#include "KendoGameMode.h"

#include "Engine/World.h"
#include "KendoHUD.h"
#include "KendoMatchActor.h"
#include "KendoPlayerController.h"

AKendoGameMode::AKendoGameMode()
{
	DefaultPawnClass = nullptr;
	PlayerControllerClass = AKendoPlayerController::StaticClass();
	HUDClass = AKendoHUD::StaticClass();
}

void AKendoGameMode::StartPlay()
{
	Super::StartPlay();
	GetWorld()->SpawnActor<AKendoMatchActor>(AKendoMatchActor::StaticClass(), FTransform::Identity);
}
