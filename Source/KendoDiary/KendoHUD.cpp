#include "KendoHUD.h"

#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Engine/Font.h"
#include "KendoMatchActor.h"
#include "Kismet/GameplayStatics.h"

void AKendoHUD::Arc(const FVector2D& Centre, float Radius, float Fraction, const FLinearColor& Color, float Thickness)
{
	constexpr int32 Steps = 72;
	const int32 Count = FMath::RoundToInt(Steps * FMath::Clamp(Fraction, 0.0f, 1.0f));
	const auto At = [&](int32 Step)
	{
		const float Angle = -UE_HALF_PI + UE_TWO_PI * static_cast<float>(Step) / Steps;
		return FVector2D(Centre.X + FMath::Cos(Angle) * Radius, Centre.Y + FMath::Sin(Angle) * Radius);
	};
	for (int32 Step = 0; Step < Count; ++Step)
	{
		const FVector2D P = At(Step), Q = At(Step + 1);
		DrawLine(P.X, P.Y, Q.X, Q.Y, Color, Thickness);
	}
}

void AKendoHUD::Centered(const FString& Text, float X, float Y, const FLinearColor& Color, float Scale)
{
	UFont* Font = GEngine->GetLargeFont();
	float Width = 0.0f, Height = 0.0f;
	GetTextSize(Text, Width, Height, Font, Scale);
	DrawText(Text, FLinearColor(0, 0, 0, 0.7f), X - Width * 0.5f + 2.0f, Y - Height * 0.5f + 2.0f, Font, Scale);
	DrawText(Text, Color, X - Width * 0.5f, Y - Height * 0.5f, Font, Scale);
}

void AKendoHUD::DrawHUD()
{
	Super::DrawHUD();
	const AKendoMatchActor* Actor = Cast<AKendoMatchActor>(UGameplayStatics::GetActorOfClass(this, AKendoMatchActor::StaticClass()));
	if (!Actor || !Canvas)
	{
		return;
	}
	const kendo::Match& M = Actor->GetMatch();
	const kendo::Fighter& Me = M.f[0];
	const float W = Canvas->ClipX, H = Canvas->ClipY, S = H / 1080.0f;
	const FVector2D C(W * 0.5f, H * 0.5f);
	const FLinearColor Paper(0.94f, 0.90f, 0.82f), Gold(0.90f, 0.70f, 0.32f), Spent(0.40f, 0.10f, 0.08f);

	// Luôn hiện: ippon và đồng hồ, sát mép trên
	const int32 Left = FMath::FloorToInt(M.clock);
	const FString Clock = M.phase == kendo::Phase::Encho ? FString(TEXT("Encho")) : FString::Printf(TEXT("%d:%02d"), Left / 60, Left % 60);
	Centered(FString::Printf(TEXT("%d    %s    %d"), M.f[0].ippon, *Clock, M.f[1].ippon), C.X, 30.0f * S, Paper, 1.3f * S);

	if (Me.act == kendo::Act::Seme)
	{
		const float R = M.tune.ringRadius * H;
		Arc(C, R, 1.0f, Me.exhausted ? Spent : Paper.CopyWithNewOpacity(0.7f), 1.5f * S);
		Arc(C, R * 1.08f, Me.sta / 100.0f, Me.exhausted ? Spent : Gold, 3.0f * S);
		DrawRect(Paper, C.X + Me.ring.x * H - 3.0f * S, C.Y - Me.ring.y * H - 3.0f * S, 6.0f * S, 6.0f * S);
	}
	const auto Mark = [&](kendo::Line Line, bool bGuard)
	{
		const kendo::V2 D = kendo::DragFromLine(Line, M.tune.swapDou > 0.5f);
		const FVector2D Dir(D.x, -D.y);
		const FVector2D Side(-Dir.Y, Dir.X);
		const FVector2D From = bGuard ? C + Dir * (0.10f * H) - Side * (0.035f * H) : C + Dir * (0.08f * H);
		const FVector2D To = bGuard ? C + Dir * (0.10f * H) + Side * (0.035f * H) : C + Dir * (0.13f * H);
		DrawLine(From.X, From.Y, To.X, To.Y, Paper, 4.0f * S);
	};
	if (Me.act == kendo::Act::Strike && !Me.strike.counter && Me.actT - Me.strike.t0 < 0.5f) Mark(Me.strike.line, false);
	if (Me.act == kendo::Act::Guard) Mark(Me.guard, true);
	if (Me.lockFlash > 0.0f || (Me.exhausted && Me.act == kendo::Act::Seme)) Centered(TEXT("Chuột phải khóa"), C.X, C.Y + 0.11f * H, FLinearColor(0.85f, 0.30f, 0.25f), 0.8f * S);
	if (Me.act == kendo::Act::Choice)
	{
		const float Off = 0.13f * W;
		Centered(FString(TEXT("Q  ")) + UTF8_TO_TCHAR(kendo::CounterFor(Me.guard, false).name), C.X - Off, C.Y, Gold, 1.2f * S);
		Centered(FString(TEXT("E  ")) + UTF8_TO_TCHAR(kendo::CounterFor(Me.guard, true).name), C.X + Off, C.Y, Gold, 1.2f * S);
	}
	// Phím di chuyển ở góc trái dưới, chuột ở góc phải dưới, chỉ vẽ cái đang bấm. Hình tạm, bố cục theo bản trình duyệt.
	const unsigned int Held = Actor->GetHeldKeys();
	const auto Cap = [&](const TCHAR* Letter, float X, float Y)
	{
		const float Half = 0.036f * H;
		DrawRect(Gold.CopyWithNewOpacity(0.9f), X - Half - 2.0f * S, Y - Half - 2.0f * S, 2.0f * Half + 4.0f * S, 2.0f * Half + 4.0f * S);
		DrawRect(FLinearColor(0.02f, 0.02f, 0.025f, 0.95f), X - Half, Y - Half, 2.0f * Half, 2.0f * Half);
		Centered(Letter, X, Y, Paper, 1.1f * S);
	};
	const float KeyX = 0.04f * W + 0.143f * H, KeyY = H - 0.117f * H, Gap = 0.091f * H;
	if (Held & kendo::kW) Cap(TEXT("W"), KeyX, KeyY - Gap);
	if (Held & kendo::kA) Cap(TEXT("A"), KeyX - Gap, KeyY);
	if (Held & kendo::kS) Cap(TEXT("S"), KeyX, KeyY);
	if (Held & kendo::kD) Cap(TEXT("D"), KeyX + Gap, KeyY);
	if (Held & (kendo::kLmb | kendo::kRmb))
	{
		const float MX = 0.94f * W - 0.095f * H, MY = H - 0.17f * H, HW = 0.034f * H, HH = 0.055f * H;
		const FLinearColor Shell(0.03f, 0.03f, 0.035f, 0.95f);
		DrawRect(Shell, MX - HW, MY - HH, 2.0f * HW, 2.0f * HH);
		if (Held & kendo::kLmb) DrawRect(FLinearColor(0.85f, 0.35f, 0.12f), MX - HW, MY - HH, HW - 1.0f * S, 0.9f * HH);
		if (Held & kendo::kRmb) DrawRect(FLinearColor(0.35f, 0.50f, 0.80f), MX + 1.0f * S, MY - HH, HW - 1.0f * S, 0.9f * HH);
	}
	if (!Actor->GetBanner().IsEmpty()) Centered(Actor->GetBanner(), C.X, 0.22f * H, Paper, 2.2f * S);
	if (!Actor->GetNote().IsEmpty()) Centered(Actor->GetNote(), C.X, 0.92f * H, Paper, 1.1f * S);
}
