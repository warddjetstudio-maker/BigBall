gdjs.menyuparam_232tresCode = {};
gdjs.menyuparam_232tresCode.localVariables = [];
gdjs.menyuparam_232tresCode.idToCallbackMap = new Map();
gdjs.menyuparam_232tresCode.GDavatarObjects1= [];
gdjs.menyuparam_232tresCode.GDavatarObjects2= [];
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects1= [];
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects2= [];
gdjs.menyuparam_232tresCode.GDNameObjects1= [];
gdjs.menyuparam_232tresCode.GDNameObjects2= [];
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects1= [];
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects2= [];
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects1= [];
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects2= [];
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects1= [];
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects2= [];
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects1= [];
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects2= [];
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects1= [];
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects2= [];
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1= [];
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects2= [];
gdjs.menyuparam_232tresCode.GDYoutubeObjects1= [];
gdjs.menyuparam_232tresCode.GDYoutubeObjects2= [];
gdjs.menyuparam_232tresCode.GDGoogleObjects1= [];
gdjs.menyuparam_232tresCode.GDGoogleObjects2= [];
gdjs.menyuparam_232tresCode.GDWhatsappObjects1= [];
gdjs.menyuparam_232tresCode.GDWhatsappObjects2= [];
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects1= [];
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects2= [];
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects1= [];
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects2= [];
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects1= [];
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects2= [];
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects1= [];
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects2= [];
gdjs.menyuparam_232tresCode.GDBouleObjects1= [];
gdjs.menyuparam_232tresCode.GDBouleObjects2= [];
gdjs.menyuparam_232tresCode.GDBoule2Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule2Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule3Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule3Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule4Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule4Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule5Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule5Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule6Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule6Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule7Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule7Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule8Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule8Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule9Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule9Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule10Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule10Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule11Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule11Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule12Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule12Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule13Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule13Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule14Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule14Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule15Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule15Objects2= [];
gdjs.menyuparam_232tresCode.GDBoule16Objects1= [];
gdjs.menyuparam_232tresCode.GDBoule16Objects2= [];


gdjs.menyuparam_232tresCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.playerAuthentication.displayAuthenticationBanner(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Large_Exit_Button"), gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1.length;i<l;++i) {
    if ( gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1[k] = gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1[i];
        ++k;
    }
}
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.menyuparam_232tresCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.menyuparam_232tresCode.GDavatarObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDavatarObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDNameObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDNameObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDYoutubeObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDYoutubeObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDGoogleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDGoogleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDWhatsappObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDWhatsappObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBouleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBouleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule2Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule2Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule3Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule3Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule4Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule4Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule5Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule5Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule6Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule6Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule7Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule7Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule8Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule8Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule9Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule9Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule10Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule10Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule11Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule11Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule12Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule12Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule13Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule13Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule14Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule14Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule15Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule15Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule16Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule16Objects2.length = 0;

gdjs.menyuparam_232tresCode.eventsList0(runtimeScene);
gdjs.menyuparam_232tresCode.GDavatarObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDavatarObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBlackAndWhiteUpVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDNameObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDNameObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteUpVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBlueTinySwordsPixelSliderObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDTinyBlackAndWhiteRightVolumeSettingObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDWhite1BitSquareSliderBorderObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDOrangeBubbleButtonObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDLarge_9595Exit_9595ButtonObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDYoutubeObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDYoutubeObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDGoogleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDGoogleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDWhatsappObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDWhatsappObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595youtubeObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDLien_9595googleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDlien_9595wattsappObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBouleObjects1.length = 0;
gdjs.menyuparam_232tresCode.GDBouleObjects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule2Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule2Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule3Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule3Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule4Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule4Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule5Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule5Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule6Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule6Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule7Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule7Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule8Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule8Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule9Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule9Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule10Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule10Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule11Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule11Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule12Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule12Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule13Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule13Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule14Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule14Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule15Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule15Objects2.length = 0;
gdjs.menyuparam_232tresCode.GDBoule16Objects1.length = 0;
gdjs.menyuparam_232tresCode.GDBoule16Objects2.length = 0;


return;

}

gdjs['menyuparam_232tresCode'] = gdjs.menyuparam_232tresCode;
