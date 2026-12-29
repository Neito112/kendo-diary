using UnrealBuildTool;

// Luật đấu thuần C++. Không được include header nào của Unreal ngoài KendoCoreModule.cpp,
// vì cùng mã này còn chạy trong kiểm thử và trong bản trình duyệt.
public class KendoCore : ModuleRules
{
	public KendoCore(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.NoPCHs;
		bUseUnity = false;
		PublicDependencyModuleNames.Add("Core");
	}
}
