gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.GDWhiteSleekButtonObjects1= [];
gdjs.MenuCode.GDWhiteSleekButtonObjects2= [];
gdjs.MenuCode.GDShareObjects1= [];
gdjs.MenuCode.GDShareObjects2= [];
gdjs.MenuCode.GDtitreObjects1= [];
gdjs.MenuCode.GDtitreObjects2= [];
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects1= [];
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects2= [];
gdjs.MenuCode.GDWorldObjects1= [];
gdjs.MenuCode.GDWorldObjects2= [];
gdjs.MenuCode.GDPlayObjects1= [];
gdjs.MenuCode.GDPlayObjects2= [];
gdjs.MenuCode.GDPauseObjects1= [];
gdjs.MenuCode.GDPauseObjects2= [];
gdjs.MenuCode.GDMenuObjects1= [];
gdjs.MenuCode.GDMenuObjects2= [];
gdjs.MenuCode.GDConfigObjects1= [];
gdjs.MenuCode.GDConfigObjects2= [];
gdjs.MenuCode.GDStarObjects1= [];
gdjs.MenuCode.GDStarObjects2= [];
gdjs.MenuCode.GDpi_95232cesObjects1= [];
gdjs.MenuCode.GDpi_95232cesObjects2= [];
gdjs.MenuCode.GDNewSpriteObjects1= [];
gdjs.MenuCode.GDNewSpriteObjects2= [];
gdjs.MenuCode.GDNewTiledSpriteObjects1= [];
gdjs.MenuCode.GDNewTiledSpriteObjects2= [];
gdjs.MenuCode.GDBouleObjects1= [];
gdjs.MenuCode.GDBouleObjects2= [];
gdjs.MenuCode.GDBoule2Objects1= [];
gdjs.MenuCode.GDBoule2Objects2= [];
gdjs.MenuCode.GDBoule3Objects1= [];
gdjs.MenuCode.GDBoule3Objects2= [];
gdjs.MenuCode.GDBoule4Objects1= [];
gdjs.MenuCode.GDBoule4Objects2= [];
gdjs.MenuCode.GDBoule5Objects1= [];
gdjs.MenuCode.GDBoule5Objects2= [];
gdjs.MenuCode.GDBoule6Objects1= [];
gdjs.MenuCode.GDBoule6Objects2= [];
gdjs.MenuCode.GDBoule7Objects1= [];
gdjs.MenuCode.GDBoule7Objects2= [];
gdjs.MenuCode.GDBoule8Objects1= [];
gdjs.MenuCode.GDBoule8Objects2= [];
gdjs.MenuCode.GDBoule9Objects1= [];
gdjs.MenuCode.GDBoule9Objects2= [];
gdjs.MenuCode.GDBoule10Objects1= [];
gdjs.MenuCode.GDBoule10Objects2= [];
gdjs.MenuCode.GDBoule11Objects1= [];
gdjs.MenuCode.GDBoule11Objects2= [];
gdjs.MenuCode.GDBoule12Objects1= [];
gdjs.MenuCode.GDBoule12Objects2= [];
gdjs.MenuCode.GDBoule13Objects1= [];
gdjs.MenuCode.GDBoule13Objects2= [];
gdjs.MenuCode.GDBoule14Objects1= [];
gdjs.MenuCode.GDBoule14Objects2= [];
gdjs.MenuCode.GDBoule15Objects1= [];
gdjs.MenuCode.GDBoule15Objects2= [];
gdjs.MenuCode.GDBoule16Objects1= [];
gdjs.MenuCode.GDBoule16Objects2= [];


gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDPlayObjects1[k] = gdjs.MenuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setString("Play");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Share"), gdjs.MenuCode.GDShareObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDShareObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDShareObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDShareObjects1[k] = gdjs.MenuCode.GDShareObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDShareObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Persos", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.MenuCode.GDMenuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDMenuObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDMenuObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDMenuObjects1[k] = gdjs.MenuCode.GDMenuObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDMenuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "menyuparamètres", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Star"), gdjs.MenuCode.GDStarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDStarObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDStarObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDStarObjects1[k] = gdjs.MenuCode.GDStarObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDStarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.leaderboards.displayLeaderboard(runtimeScene, "a71b9e55-8e52-4550-a990-4fad4f24ddc4", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("pièces"), gdjs.MenuCode.GDpi_95232cesObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDpi_95232cesObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDpi_95232cesObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getFirstVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2))));
}
}
}

}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();
try { if (gdjs.bb) gdjs.bb.onMenu(runtimeScene); } catch (e) { console.error("[BB]", e); }

gdjs.MenuCode.GDWhiteSleekButtonObjects1.length = 0;
gdjs.MenuCode.GDWhiteSleekButtonObjects2.length = 0;
gdjs.MenuCode.GDShareObjects1.length = 0;
gdjs.MenuCode.GDShareObjects2.length = 0;
gdjs.MenuCode.GDtitreObjects1.length = 0;
gdjs.MenuCode.GDtitreObjects2.length = 0;
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects1.length = 0;
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects2.length = 0;
gdjs.MenuCode.GDWorldObjects1.length = 0;
gdjs.MenuCode.GDWorldObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDPauseObjects1.length = 0;
gdjs.MenuCode.GDPauseObjects2.length = 0;
gdjs.MenuCode.GDMenuObjects1.length = 0;
gdjs.MenuCode.GDMenuObjects2.length = 0;
gdjs.MenuCode.GDConfigObjects1.length = 0;
gdjs.MenuCode.GDConfigObjects2.length = 0;
gdjs.MenuCode.GDStarObjects1.length = 0;
gdjs.MenuCode.GDStarObjects2.length = 0;
gdjs.MenuCode.GDpi_95232cesObjects1.length = 0;
gdjs.MenuCode.GDpi_95232cesObjects2.length = 0;
gdjs.MenuCode.GDNewSpriteObjects1.length = 0;
gdjs.MenuCode.GDNewSpriteObjects2.length = 0;
gdjs.MenuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MenuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.MenuCode.GDBouleObjects1.length = 0;
gdjs.MenuCode.GDBouleObjects2.length = 0;
gdjs.MenuCode.GDBoule2Objects1.length = 0;
gdjs.MenuCode.GDBoule2Objects2.length = 0;
gdjs.MenuCode.GDBoule3Objects1.length = 0;
gdjs.MenuCode.GDBoule3Objects2.length = 0;
gdjs.MenuCode.GDBoule4Objects1.length = 0;
gdjs.MenuCode.GDBoule4Objects2.length = 0;
gdjs.MenuCode.GDBoule5Objects1.length = 0;
gdjs.MenuCode.GDBoule5Objects2.length = 0;
gdjs.MenuCode.GDBoule6Objects1.length = 0;
gdjs.MenuCode.GDBoule6Objects2.length = 0;
gdjs.MenuCode.GDBoule7Objects1.length = 0;
gdjs.MenuCode.GDBoule7Objects2.length = 0;
gdjs.MenuCode.GDBoule8Objects1.length = 0;
gdjs.MenuCode.GDBoule8Objects2.length = 0;
gdjs.MenuCode.GDBoule9Objects1.length = 0;
gdjs.MenuCode.GDBoule9Objects2.length = 0;
gdjs.MenuCode.GDBoule10Objects1.length = 0;
gdjs.MenuCode.GDBoule10Objects2.length = 0;
gdjs.MenuCode.GDBoule11Objects1.length = 0;
gdjs.MenuCode.GDBoule11Objects2.length = 0;
gdjs.MenuCode.GDBoule12Objects1.length = 0;
gdjs.MenuCode.GDBoule12Objects2.length = 0;
gdjs.MenuCode.GDBoule13Objects1.length = 0;
gdjs.MenuCode.GDBoule13Objects2.length = 0;
gdjs.MenuCode.GDBoule14Objects1.length = 0;
gdjs.MenuCode.GDBoule14Objects2.length = 0;
gdjs.MenuCode.GDBoule15Objects1.length = 0;
gdjs.MenuCode.GDBoule15Objects2.length = 0;
gdjs.MenuCode.GDBoule16Objects1.length = 0;
gdjs.MenuCode.GDBoule16Objects2.length = 0;

gdjs.MenuCode.eventsList0(runtimeScene);
gdjs.MenuCode.GDWhiteSleekButtonObjects1.length = 0;
gdjs.MenuCode.GDWhiteSleekButtonObjects2.length = 0;
gdjs.MenuCode.GDShareObjects1.length = 0;
gdjs.MenuCode.GDShareObjects2.length = 0;
gdjs.MenuCode.GDtitreObjects1.length = 0;
gdjs.MenuCode.GDtitreObjects2.length = 0;
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects1.length = 0;
gdjs.MenuCode.GDjouer_9595en_9595ligneObjects2.length = 0;
gdjs.MenuCode.GDWorldObjects1.length = 0;
gdjs.MenuCode.GDWorldObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDPauseObjects1.length = 0;
gdjs.MenuCode.GDPauseObjects2.length = 0;
gdjs.MenuCode.GDMenuObjects1.length = 0;
gdjs.MenuCode.GDMenuObjects2.length = 0;
gdjs.MenuCode.GDConfigObjects1.length = 0;
gdjs.MenuCode.GDConfigObjects2.length = 0;
gdjs.MenuCode.GDStarObjects1.length = 0;
gdjs.MenuCode.GDStarObjects2.length = 0;
gdjs.MenuCode.GDpi_95232cesObjects1.length = 0;
gdjs.MenuCode.GDpi_95232cesObjects2.length = 0;
gdjs.MenuCode.GDNewSpriteObjects1.length = 0;
gdjs.MenuCode.GDNewSpriteObjects2.length = 0;
gdjs.MenuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MenuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.MenuCode.GDBouleObjects1.length = 0;
gdjs.MenuCode.GDBouleObjects2.length = 0;
gdjs.MenuCode.GDBoule2Objects1.length = 0;
gdjs.MenuCode.GDBoule2Objects2.length = 0;
gdjs.MenuCode.GDBoule3Objects1.length = 0;
gdjs.MenuCode.GDBoule3Objects2.length = 0;
gdjs.MenuCode.GDBoule4Objects1.length = 0;
gdjs.MenuCode.GDBoule4Objects2.length = 0;
gdjs.MenuCode.GDBoule5Objects1.length = 0;
gdjs.MenuCode.GDBoule5Objects2.length = 0;
gdjs.MenuCode.GDBoule6Objects1.length = 0;
gdjs.MenuCode.GDBoule6Objects2.length = 0;
gdjs.MenuCode.GDBoule7Objects1.length = 0;
gdjs.MenuCode.GDBoule7Objects2.length = 0;
gdjs.MenuCode.GDBoule8Objects1.length = 0;
gdjs.MenuCode.GDBoule8Objects2.length = 0;
gdjs.MenuCode.GDBoule9Objects1.length = 0;
gdjs.MenuCode.GDBoule9Objects2.length = 0;
gdjs.MenuCode.GDBoule10Objects1.length = 0;
gdjs.MenuCode.GDBoule10Objects2.length = 0;
gdjs.MenuCode.GDBoule11Objects1.length = 0;
gdjs.MenuCode.GDBoule11Objects2.length = 0;
gdjs.MenuCode.GDBoule12Objects1.length = 0;
gdjs.MenuCode.GDBoule12Objects2.length = 0;
gdjs.MenuCode.GDBoule13Objects1.length = 0;
gdjs.MenuCode.GDBoule13Objects2.length = 0;
gdjs.MenuCode.GDBoule14Objects1.length = 0;
gdjs.MenuCode.GDBoule14Objects2.length = 0;
gdjs.MenuCode.GDBoule15Objects1.length = 0;
gdjs.MenuCode.GDBoule15Objects2.length = 0;
gdjs.MenuCode.GDBoule16Objects1.length = 0;
gdjs.MenuCode.GDBoule16Objects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
