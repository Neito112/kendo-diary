#pragma once

#include "CoreMinimal.h"
#include "GameFramework/HUD.h"
#include "KendoHUD.generated.h"

// HUD theo trạng thái: mỗi lúc chỉ vẽ đúng thứ đang cần.
UCLASS()
class KENDODIARY_API AKendoHUD : public AHUD
{
	GENERATED_BODY()

public:
	virtual void DrawHUD() override;

private:
	void Arc(const FVector2D& Centre, float Radius, float Fraction, const FLinearColor& Color, float Thickness);
	void Centered(const FString& Text, float X, float Y, const FLinearColor& Color, float Scale);
};
