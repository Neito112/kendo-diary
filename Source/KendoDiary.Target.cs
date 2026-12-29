using UnrealBuildTool;

public class KendoDiaryTarget : TargetRules
{
	public KendoDiaryTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("KendoDiary");
	}
}
