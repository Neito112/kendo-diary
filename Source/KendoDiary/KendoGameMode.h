#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "KendoGameMode.generated.h"

UCLASS()
class KENDODIARY_API AKendoGameMode : public AGameModeBase
{
	GENERATED_BODY()

public:
	AKendoGameMode();
	virtual void StartPlay() override;
};
