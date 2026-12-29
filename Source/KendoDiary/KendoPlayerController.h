#pragma once

#include "CoreMinimal.h"
#include "GameFramework/PlayerController.h"
#include "kendo/Fighter.h"
#include "KendoPlayerController.generated.h"

// Gom phím và chuột thành kendo::Input. Không chứa luật chơi.
UCLASS()
class KENDODIARY_API AKendoPlayerController : public APlayerController
{
	GENERATED_BODY()

public:
	AKendoPlayerController();
	virtual void BeginPlay() override;
	virtual void PlayerTick(float DeltaTime) override;

	// Lấy phần đã gom rồi xóa phần "vừa ấn" và phần chuột.
	kendo::Input TakeInput();

private:
	kendo::Input Pending;
};
