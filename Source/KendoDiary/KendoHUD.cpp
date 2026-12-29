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
	const FLinearColor Paper = FLinearColor(FColor(0xEF, 0xE6, 0xD3)), Gold = FLinearColor(FColor(0xE0, 0xB7, 0x68)), RedLit = FLinearColor(FColor(0xEE, 0x7A, 0x6F)), Spent(0.40f, 0.10f, 0.08f);
	// Số đo theo bố cục 1920x1080 đã duyệt, xem web/src/index.html là bản đang chạy.
	const bool bChoosing = Me.act == kendo::Act::Choice;

	// Luôn hiện: ippon và đồng hồ, sát mép trên
	const int32 Left = FMath::FloorToInt(M.clock);
	const FString Clock = M.phase == kendo::Phase::Encho ? FString(TEXT("Encho")) : FString::Printf(TEXT("%d:%02d"), Left / 60, Left % 60);
	Centered(Clock, C.X, 51.0f * S, Paper, 1.5f * S);
	for (int32 Side = 0; Side < 2; ++Side)
	{
		const float Dir = Side == 0 ? -1.0f : 1.0f;
		const FLinearColor Color = Side == 0 ? RedLit : Paper;
		for (int32 N = 0; N < 2; ++N)
		{
			// Ippon đầu nằm ngoài, ippon sau nằm sát đồng hồ
			const FVector2D Dot(C.X + Dir * (N == 0 ? 116.0f : 87.0f) * S, 51.0f * S);
			Arc(Dot, 8.5f * S, 1.0f, Color, 2.0f * S);
			if (N < M.f[Side].ippon) for (float R = 1.0f; R < 8.5f; R += 1.5f) Arc(Dot, R * S, 1.0f, Color, 2.5f * S);
		}
	}

	if (Me.act == kendo::Act::Seme)
	{
		const float R = M.tune.ringRadius * H;
		Arc(C, R, 1.0f, Me.exhausted ? Spent : Paper.CopyWithNewOpacity(0.7f), 1.5f * S);
		Arc(C, R * 1.107f, Me.sta / 100.0f, Me.exhausted ? Spent : Gold, 4.0f * S);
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
	if (bChoosing)
	{
		// Q kết thúc ở x = 910, E bắt đầu ở x = 1010, y từ 850 tới 950; vạch thời gian ở y = 984
		for (int32 Side = 0; Side < 2; ++Side)
		{
			const float Dir = Side == 0 ? -1.0f : 1.0f, X = C.X + Dir * 100.0f * S, Y = 900.0f * S;
			DrawRect(Gold, X - 52.0f * S, Y - 52.0f * S, 104.0f * S, 104.0f * S);
			DrawRect(FLinearColor(0.02f, 0.02f, 0.025f, 0.95f), X - 50.0f * S, Y - 50.0f * S, 100.0f * S, 100.0f * S);
			Centered(Side == 0 ? TEXT("Q") : TEXT("E"), X, Y, Gold, 1.6f * S);
			Centered(UTF8_TO_TCHAR(kendo::CounterFor(Me.guard, Side == 1).name), C.X + Dir * 310.0f * S, Y - 14.0f * S, Paper, 1.3f * S);
			Centered(Side == 0 ? TEXT("hoặc kéo trái") : TEXT("hoặc kéo phải"), C.X + Dir * 310.0f * S, Y + 24.0f * S, Paper.CopyWithNewOpacity(0.7f), 0.9f * S);
		}
		const float Left01 = FMath::Clamp(1.0f - Me.actT / M.tune.tChoice, 0.0f, 1.0f);
		DrawRect(Gold, C.X - 150.0f * S * Left01, 984.0f * S, 300.0f * S * Left01, 4.0f * S);
	}
	// Phím di chuyển ở góc trái dưới, chuột ở góc phải dưới, chỉ vẽ cái đang bấm. Hình tạm, bố cục theo bản trình duyệt.
	const unsigned int Held = bChoosing ? 0u : Actor->GetHeldKeys();  // lúc chọn phản đòn thì mọi thứ khác ẩn
	const auto Cap = [&](const TCHAR* Letter, float X, float Y)
	{
		const float Half = 0.036f * H;
		DrawRect(Gold.CopyWithNewOpacity(0.9f), X - Half - 2.0f * S, Y - Half - 2.0f * S, 2.0f * Half + 4.0f * S, 2.0f * Half + 4.0f * S);
		DrawRect(FLinearColor(0.02f, 0.02f, 0.025f, 0.95f), X - Half, Y - Half, 2.0f * Half, 2.0f * Half);
		Centered(Letter, X, Y, Paper, 1.1f * S);
	};
	const float KeyX = 229.0f * S, KeyY = H - 124.0f * S, Gap = 0.091f * H;
	if (Held & kendo::kW) Cap(TEXT("W"), KeyX, KeyY - Gap);
	if (Held & kendo::kA) Cap(TEXT("A"), KeyX - Gap, KeyY);
	if (Held & kendo::kS) Cap(TEXT("S"), KeyX, KeyY);
	if (Held & kendo::kD) Cap(TEXT("D"), KeyX + Gap, KeyY);
	if (Held & (kendo::kLmb | kendo::kRmb))
	{
		const float MX = W - 169.0f * S, MY = H - 193.0f * S, HW = 0.034f * H, HH = 0.055f * H;
		const FLinearColor Shell(0.03f, 0.03f, 0.035f, 0.95f);
		DrawRect(Shell, MX - HW, MY - HH, 2.0f * HW, 2.0f * HH);
		if (Held & kendo::kLmb) DrawRect(FLinearColor(0.85f, 0.35f, 0.12f), MX - HW, MY - HH, HW - 1.0f * S, 0.9f * HH);
		if (Held & kendo::kRmb) DrawRect(FLinearColor(0.35f, 0.50f, 0.80f), MX + 1.0f * S, MY - HH, HW - 1.0f * S, 0.9f * HH);
	}
	if (!Actor->GetBanner().IsEmpty()) Centered(Actor->GetBanner(), C.X, 850.0f * S, Paper, 3.2f * S);
	else if (!Actor->GetNote().IsEmpty()) Centered(Actor->GetNote(), C.X, 855.0f * S, Paper, 1.1f * S);
}
