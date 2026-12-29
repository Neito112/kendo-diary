#include "KendoMatchActor.h"

#include "Camera/CameraComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/SkyAtmosphereComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "KendoPlayerController.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Misc/DateTime.h"
#include "UObject/ConstructorHelpers.h"

namespace
{
	// Lõi: x phải, y lên, z về phía người xem, mét. Unreal: X tới trước, Y phải, Z lên, xăng-ti-mét.
	FVector ToUnreal(const kendo::V3& P)
	{
		return FVector(-P.z, P.x, P.y) * 100.0;
	}

	FString FromUtf8(const char* Text)
	{
		return FString(UTF8_TO_TCHAR(Text));
	}

	FString Reason(const kendo::JudgeReport& J)
	{
		switch (J.result)
		{
		case kendo::Result::Whiff: return (J.flags & kendo::kBlade) ? TEXT("Hụt, mũi kiếm lệch khỏi đối thủ") : TEXT("Hụt, kiếm chưa tới");
		case kendo::Result::Blocked: return TEXT("Bị đỡ");
		case kendo::Result::Perfect: return TEXT("Bị đỡ hoàn hảo");
		default: break;
		}
		if (J.flags & kendo::kAiuchi) return TEXT("Hai bên cùng trúng, không ai được điểm");
		TArray<FString> Miss;
		if (!(J.flags & kendo::kBlade)) Miss.Add(TEXT("trúng gốc kiếm vì đứng quá gần"));
		if (!(J.flags & kendo::kHasuji)) Miss.Add(TEXT("lưỡi kiếm lệch hướng"));
		if (!(J.flags & kendo::kKiKenTai)) Miss.Add(TEXT("kiếm và chân không cùng lúc"));
		if (!(J.flags & kendo::kZanshin)) Miss.Add(TEXT("thiếu zanshin"));
		return Miss.Num() > 0 ? TEXT("Trúng nhưng ") + FString::Join(Miss, TEXT(", ")) : FString();
	}
}

AKendoMatchActor::AKendoMatchActor()
{
	PrimaryActorTick.bCanEverTick = true;

	USceneComponent* Root = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	SetRootComponent(Root);
	Camera = CreateDefaultSubobject<UCameraComponent>(TEXT("Camera"));
	Camera->SetupAttachment(Root);
	Camera->SetConstraintAspectRatio(false);

	static ConstructorHelpers::FObjectFinder<UStaticMesh> Cylinder(TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
	static ConstructorHelpers::FObjectFinder<UStaticMesh> Sphere(TEXT("/Engine/BasicShapes/Sphere.Sphere"));
	static ConstructorHelpers::FObjectFinder<UStaticMesh> Cube(TEXT("/Engine/BasicShapes/Cube.Cube"));
	CylinderMesh = Cylinder.Object;
	SphereMesh = Sphere.Object;
	CubeMesh = Cube.Object;
}

void AKendoMatchActor::BeginPlay()
{
	Super::BeginPlay();
	BuildDojo();
	BuildFighter(0);
	BuildFighter(1);
	Restart();
	if (APlayerController* Controller = GetWorld()->GetFirstPlayerController())
	{
		Controller->SetViewTarget(this);
	}
}

void AKendoMatchActor::Restart()
{
	Opponent.mode = kendo::AiMode::Duel;
	Opponent.rank = FMath::Clamp(AiRank, 0, 11);
	Opponent.Reset(static_cast<unsigned int>(FDateTime::Now().GetTicks() & 0x7fffffff));
	Match.f[1].footEarly = Opponent.FootEarly();
	Match.Reset(false);
	View.started = false;
	Accumulator = 0.0f;
	Freeze = 0.0f;
	Note.Reset();
	Banner.Reset();
}

UStaticMeshComponent* AKendoMatchActor::AddPart(UStaticMesh* Mesh, const FLinearColor& Color, bool bShadow)
{
	UStaticMeshComponent* Part = NewObject<UStaticMeshComponent>(this);
	Part->SetupAttachment(GetRootComponent());
	Part->SetMobility(EComponentMobility::Movable);
	Part->SetStaticMesh(Mesh);
	Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	Part->SetCastShadow(bShadow);
	Part->RegisterComponent();
	if (UMaterialInstanceDynamic* Material = Part->CreateDynamicMaterialInstance(0))
	{
		Material->SetVectorParameterValue(TEXT("Color"), Color);
	}
	Parts.Add(Part);
	return Part;
}

void AKendoMatchActor::BuildDojo()
{
	const auto Box = [this](const FVector& Centre, const FVector& Size, const FLinearColor& Color)
	{
		UStaticMeshComponent* Part = AddPart(CubeMesh, Color);
		Part->SetWorldLocation(Centre);
		Part->SetWorldScale3D(Size / 100.0);
	};
	const FLinearColor Wood(0.36f, 0.20f, 0.09f), Dark(0.10f, 0.05f, 0.025f), Paper(0.85f, 0.76f, 0.60f), Tape(0.88f, 0.86f, 0.80f);
	Box(FVector(0, 0, -5), FVector(1800, 1800, 10), Wood);
	for (int32 Side = -1; Side <= 1; Side += 2)
	{
		Box(FVector(500 * Side, 0, 0.1), FVector(8, 1008, 0.4), Tape);
		Box(FVector(0, 500 * Side, 0.1), FVector(1000, 8, 0.4), Tape);
		Box(FVector(140 * Side, 0, 0.1), FVector(5, 50, 0.4), Tape);
		Box(FVector(900 * Side, 0, 50), FVector(10, 1800, 100), Dark);
		Box(FVector(0, 900 * Side, 50), FVector(1800, 10, 100), Dark);
		Box(FVector(905 * Side, 0, 200), FVector(6, 1800, 200), Paper);
		Box(FVector(0, 905 * Side, 200), FVector(1800, 6, 200), Paper);
	}

	UDirectionalLightComponent* Sun = NewObject<UDirectionalLightComponent>(this);
	Sun->SetupAttachment(GetRootComponent());
	Sun->SetMobility(EComponentMobility::Movable);
	Sun->SetIntensity(6.0f);
	Sun->SetLightColor(FLinearColor(1.0f, 0.88f, 0.70f));
	Sun->SetWorldRotation(FRotator(-48.0, 60.0, 0.0));
	Sun->RegisterComponent();
	USkyAtmosphereComponent* Sky = NewObject<USkyAtmosphereComponent>(this);
	Sky->SetupAttachment(GetRootComponent());
	Sky->RegisterComponent();
	USkyLightComponent* Fill = NewObject<USkyLightComponent>(this);
	Fill->SetupAttachment(GetRootComponent());
	Fill->SetMobility(EComponentMobility::Movable);
	Fill->bRealTimeCapture = true;
	Fill->SetIntensity(1.2f);
	Fill->RegisterComponent();
}

void AKendoMatchActor::BuildFighter(int32 Index)
{
	using namespace kendo;
	const FLinearColor Clay = Index == 0 ? FLinearColor(0.50f, 0.49f, 0.46f) : FLinearColor(0.15f, 0.17f, 0.20f);
	const FLinearColor Bamboo(0.58f, 0.36f, 0.13f), Leather(0.80f, 0.76f, 0.66f);
	const auto Bone = [&](int32 A, int32 B, float Radius, const FLinearColor& Color)
	{
		FBone Entry;
		Entry.Mesh = AddPart(CylinderMesh, Color);
		Entry.A = A;
		Entry.B = B;
		Entry.Radius = Radius;
		Bones[Index].Add(Entry);
	};
	const auto Ball = [&](int32 A, float Radius)
	{
		FBone Entry;
		Entry.Mesh = AddPart(SphereMesh, Clay);
		Entry.A = Entry.B = A;
		Entry.Radius = Radius;
		Bones[Index].Add(Entry);
	};
	Bone(jPelvis, jChest, 0.155f, Clay);
	Bone(jShL, jShR, 0.060f, Clay);
	Bone(jNeck, jHead, 0.052f, Clay);
	Bone(jShL, jElL, 0.045f, Clay);
	Bone(jElL, jHaL, 0.034f, Clay);
	Bone(jShR, jElR, 0.045f, Clay);
	Bone(jElR, jHaR, 0.034f, Clay);
	Bone(jHipL, jKnL, 0.070f, Clay);
	Bone(jKnL, jAnL, 0.046f, Clay);
	Bone(jAnL, jToL, 0.034f, Clay);
	Bone(jHipR, jKnR, 0.070f, Clay);
	Bone(jKnR, jAnR, 0.046f, Clay);
	Bone(jAnR, jToR, 0.034f, Clay);
	Ball(jHead, 0.110f);
	for (const int32 Joint : {jShL, jShR}) Ball(Joint, 0.058f);
	for (const int32 Joint : {jElL, jElR, jHaL, jHaR}) Ball(Joint, 0.042f);
	for (const int32 Joint : {jKnL, jKnR, jAnL, jAnR}) Ball(Joint, 0.052f);
	Bone(jButt, jTsuba, 0.0155f, Leather);
	Bone(jTsuba, jTip, 0.0130f, Bamboo);
}

void AKendoMatchActor::DrawFighter(int32 Index)
{
	kendo::V3 Joint[kendo::kJointCount];
	kendo::SolveSkeleton(Match.f[Index], Joint);
	for (const FBone& Entry : Bones[Index])
	{
		const FVector A = ToUnreal(Joint[Entry.A]);
		const double Width = Entry.Radius * 2.0;
		if (Entry.A == Entry.B)
		{
			Entry.Mesh->SetWorldLocation(A);
			Entry.Mesh->SetWorldScale3D(FVector(Width));
			Entry.Mesh->SetVisibility(!(View.first && Index == 0 && Entry.A == kendo::jHead));
			continue;
		}
		const FVector Delta = ToUnreal(Joint[Entry.B]) - A;
		const double Length = Delta.Size();
		Entry.Mesh->SetWorldLocation(A + Delta * 0.5);
		Entry.Mesh->SetWorldRotation(FRotationMatrix::MakeFromZ(Delta).ToQuat());
		Entry.Mesh->SetWorldScale3D(FVector(Width, Width, Length / 100.0));
	}
}

void AKendoMatchActor::Say(const FString& Text, float Seconds)
{
	Note = Text;
	NoteTime = Seconds;
}

void AKendoMatchActor::Shout(const FString& Text, float Seconds)
{
	Banner = Text;
	BannerTime = Seconds;
}

void AKendoMatchActor::HandleEvents()
{
	kendo::Event E;
	while (Match.PollEvent(E))
	{
		const bool bMine = E.who == 0;
		switch (E.type)
		{
		case kendo::Ev::Hajime: Shout(TEXT("Hajime"), 0.9f); break;
		case kendo::Ev::Encho: Shout(TEXT("Encho")); break;
		case kendo::Ev::Hansoku: Shout(TEXT("Hansoku, ra khỏi sân")); break;
		case kendo::Ev::Clash: if (bMine) Say(TEXT("Đỡ được"), 1.2f); break;
		case kendo::Ev::Perfect: Freeze = 0.07f; break;
		case kendo::Ev::Hit: if ((E.b & 15) == 15) Freeze = 0.085f; break;
		case kendo::Ev::Feint: if (bMine) Say(TEXT("Đòn giả"), 0.9f); break;
		case kendo::Ev::Harai: if (bMine) Say(TEXT("Harai, kiếm đối thủ lệch ra"), 1.2f); break;
		case kendo::Ev::CounterGo: if (bMine) Say(FromUtf8(kendo::CounterName(E.a)), 1.4f); break;
		case kendo::Ev::GuardMiss: if (bMine) Say(E.a == 1 ? TEXT("Đỡ muộn") : TEXT("Đỡ hụt, đỡ quá sớm"), 1.6f); break;
		case kendo::Ev::Judge:
			if (bMine)
			{
				const FString Why = Reason(Match.last[0]);
				if (!Why.IsEmpty()) Say(Why);
			}
			break;
		case kendo::Ev::Ippon:
		{
			const FString Name = E.b > 0 ? FromUtf8(kendo::CounterName(E.b - 1)) : FromUtf8(kendo::LineName(static_cast<kendo::Line>(E.a), false));
			Shout(FString::Printf(TEXT("Ippon %s: %s"), bMine ? TEXT("đỏ") : TEXT("trắng"), *Name));
			break;
		}
		case kendo::Ev::Over: Shout(bMine ? TEXT("Bạn thắng. Bấm R để đấu lại") : TEXT("Bạn thua. Bấm R để đấu lại"), 600.0f); break;
		default: break;
		}
	}
}

void AKendoMatchActor::Tick(float DeltaSeconds)
{
	Super::Tick(DeltaSeconds);
	NoteTime -= DeltaSeconds;
	BannerTime -= DeltaSeconds;
	if (NoteTime <= 0.0f) Note.Reset();
	if (BannerTime <= 0.0f) Banner.Reset();

	if (Freeze > 0.0f)
	{
		Freeze -= DeltaSeconds;
	}
	else
	{
		Accumulator += FMath::Min(DeltaSeconds, 0.1f);
	}
	AKendoPlayerController* Controller = Cast<AKendoPlayerController>(GetWorld()->GetFirstPlayerController());
	while (Accumulator >= kendo::Match::kDt)
	{
		Accumulator -= kendo::Match::kDt;
		const kendo::Input Mine = Controller ? Controller->TakeInput() : kendo::Input();
		HeldKeys = Mine.held;
		const kendo::Input Theirs = Opponent.Think(Match, 1);
		Match.Tick(Mine, Theirs);
		kendo::UpdateCamera(View, Match, 0, kendo::Match::kDt);
	}
	HandleEvents();
	DrawFighter(0);
	DrawFighter(1);

	const FVector Eye = ToUnreal(View.pos), Look = ToUnreal(View.look);
	Camera->SetWorldLocationAndRotation(Eye, (Look - Eye).Rotation());
	// Lõi dùng góc mở dọc, Unreal dùng góc mở ngang.
	int32 SizeX = 16, SizeY = 9;
	if (Controller) Controller->GetViewportSize(SizeX, SizeY);
	const float Aspect = SizeY > 0 ? static_cast<float>(SizeX) / static_cast<float>(SizeY) : 16.0f / 9.0f;
	const float HalfV = FMath::DegreesToRadians(View.fov * 0.5f);
	Camera->SetFieldOfView(FMath::RadiansToDegrees(2.0f * FMath::Atan(FMath::Tan(HalfV) * Aspect)));
}
