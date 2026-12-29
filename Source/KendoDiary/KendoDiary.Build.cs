using UnrealBuildTool;

public class KendoDiary : ModuleRules
{
	public KendoDiary(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
		PublicDependencyModuleNames.AddRange(new string[] { "Core", "CoreUObject", "Engine", "InputCore", "KendoCore" });
	}
}
