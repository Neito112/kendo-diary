#include "KendoPlayerController.h"

#include "InputCoreTypes.h"
#include "KendoMatchActor.h"
#include "Kismet/GameplayStatics.h"

AKendoPlayerController::AKendoPlayerController()
{
	bShowMouseCursor = false;
	PrimaryActorTick.bCanEverTick = true;
}

void AKendoPlayerController::BeginPlay()
{
	Super::BeginPlay();
	SetInputMode(FInputModeGameOnly());
}

void AKendoPlayerController::PlayerTick(float DeltaTime)
{
	Super::PlayerTick(DeltaTime);

	struct FMap { FKey Key; unsigned int Bit; };
	const FMap Map[] = {
		{EKeys::W, kendo::kW}, {EKeys::A, kendo::kA}, {EKeys::S, kendo::kS}, {EKeys::D, kendo::kD},
		{EKeys::LeftMouseButton, kendo::kLmb}, {EKeys::RightMouseButton, kendo::kRmb},
		{EKeys::Q, kendo::kQ}, {EKeys::E, kendo::kE},
	};
	Pending.held = 0;
	for (const FMap& Entry : Map)
	{
		if (IsInputKeyDown(Entry.Key)) Pending.held |= Entry.Bit;
		if (WasInputKeyJustPressed(Entry.Key)) Pending.pressed |= Entry.Bit;
		if (WasInputKeyJustReleased(Entry.Key)) Pending.released |= Entry.Bit;
	}

	float MouseX = 0.0f, MouseY = 0.0f;
	GetInputMouseDelta(MouseX, MouseY);
	int32 SizeX = 0, SizeY = 0;
	GetViewportSize(SizeX, SizeY);
	const float Height = static_cast<float>(FMath::Max(SizeY, 1));
	Pending.dx += MouseX / Height;
	Pending.dy += MouseY / Height;

	if (AKendoMatchActor* Match = Cast<AKendoMatchActor>(UGameplayStatics::GetActorOfClass(this, AKendoMatchActor::StaticClass())))
	{
		if (WasInputKeyJustPressed(EKeys::C)) Match->SwapCameraSide();
		if (WasInputKeyJustPressed(EKeys::V)) Match->ToggleFirstPerson();
		if (WasInputKeyJustPressed(EKeys::R)) Match->Restart();
		if (WasInputKeyJustPressed(EKeys::MouseScrollUp)) Match->Zoom(-0.05f);
		if (WasInputKeyJustPressed(EKeys::MouseScrollDown)) Match->Zoom(0.05f);
	}
}

kendo::Input AKendoPlayerController::TakeInput()
{
	const kendo::Input Out = Pending;
	Pending.pressed = 0;
	Pending.released = 0;
	Pending.dx = 0.0f;
	Pending.dy = 0.0f;
	return Out;
}
