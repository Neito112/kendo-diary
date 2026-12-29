#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "kendo/Ai.h"
#include "kendo/Match.h"
#include "KendoMatchActor.generated.h"

class UCameraComponent;
class UMaterialInstanceDynamic;
class UStaticMesh;
class UStaticMeshComponent;

// Chạy lõi trận đấu theo nhịp cố định 120 Hz và dựng hình tạm bằng khối có sẵn của Unreal.
// Sau này thay phần dựng hình bằng nhân vật thật, phần chạy trận giữ nguyên.
UCLASS()
class KENDODIARY_API AKendoMatchActor : public AActor
{
	GENERATED_BODY()

public:
	AKendoMatchActor();
	virtual void BeginPlay() override;
	virtual void Tick(float DeltaSeconds) override;

	void Restart();
	void SwapCameraSide() { View.sideGoal = -View.sideGoal; }
	void ToggleFirstPerson() { View.first = !View.first; }
	void Zoom(float Delta) { View.zoom = FMath::Clamp(View.zoom + Delta, 0.90f, 1.45f); }

	const kendo::Match& GetMatch() const { return Match; }
	const FString& GetNote() const { return Note; }
	unsigned int GetHeldKeys() const { return HeldKeys; }
	const FString& GetBanner() const { return Banner; }

	// 0 là 9 Kyu, 11 là 3 Dan
	UPROPERTY(EditAnywhere, Category = "Kendo", meta = (ClampMin = "0", ClampMax = "11"))
	int32 AiRank = 3;

private:
	struct FBone
	{
		TObjectPtr<UStaticMeshComponent> Mesh;
		int32 A = 0;
		int32 B = 0;
		float Radius = 0.05f;
	};

	UPROPERTY()
	TObjectPtr<UCameraComponent> Camera;

	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> Parts;

	UPROPERTY()
	TObjectPtr<UStaticMesh> CylinderMesh;

	UPROPERTY()
	TObjectPtr<UStaticMesh> SphereMesh;

	UPROPERTY()
	TObjectPtr<UStaticMesh> CubeMesh;

	TArray<FBone> Bones[2];
	kendo::Match Match;
	kendo::Ai Opponent;
	kendo::Camera View;
	float Accumulator = 0.0f;
	float Freeze = 0.0f;
	float NoteTime = 0.0f;
	float BannerTime = 0.0f;
	FString Note;
	unsigned int HeldKeys = 0u;  // phím người chơi đang giữ, để HUD vẽ
	FString Banner;

	UStaticMeshComponent* AddPart(UStaticMesh* Mesh, const FLinearColor& Color, bool bShadow = true);
	void BuildDojo();
	void BuildFighter(int32 Index);
	void DrawFighter(int32 Index);
	void HandleEvents();
	void Say(const FString& Text, float Seconds = 2.6f);
	void Shout(const FString& Text, float Seconds = 1.9f);
};
