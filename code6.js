gdjs.GameOverCode = {};
gdjs.GameOverCode.localVariables = [];
gdjs.GameOverCode.idToCallbackMap = new Map();
gdjs.GameOverCode.GDRetryObjects1= [];
gdjs.GameOverCode.GDRetryObjects2= [];
gdjs.GameOverCode.GDMenuObjects1= [];
gdjs.GameOverCode.GDMenuObjects2= [];
gdjs.GameOverCode.GDNewTextObjects1= [];
gdjs.GameOverCode.GDNewTextObjects2= [];
gdjs.GameOverCode.GDNewTiledSpriteObjects1= [];
gdjs.GameOverCode.GDNewTiledSpriteObjects2= [];
gdjs.GameOverCode.GDBouleObjects1= [];
gdjs.GameOverCode.GDBouleObjects2= [];
gdjs.GameOverCode.GDBoule2Objects1= [];
gdjs.GameOverCode.GDBoule2Objects2= [];
gdjs.GameOverCode.GDBoule3Objects1= [];
gdjs.GameOverCode.GDBoule3Objects2= [];
gdjs.GameOverCode.GDBoule4Objects1= [];
gdjs.GameOverCode.GDBoule4Objects2= [];
gdjs.GameOverCode.GDBoule5Objects1= [];
gdjs.GameOverCode.GDBoule5Objects2= [];
gdjs.GameOverCode.GDBoule6Objects1= [];
gdjs.GameOverCode.GDBoule6Objects2= [];
gdjs.GameOverCode.GDBoule7Objects1= [];
gdjs.GameOverCode.GDBoule7Objects2= [];
gdjs.GameOverCode.GDBoule8Objects1= [];
gdjs.GameOverCode.GDBoule8Objects2= [];
gdjs.GameOverCode.GDBoule9Objects1= [];
gdjs.GameOverCode.GDBoule9Objects2= [];
gdjs.GameOverCode.GDBoule10Objects1= [];
gdjs.GameOverCode.GDBoule10Objects2= [];
gdjs.GameOverCode.GDBoule11Objects1= [];
gdjs.GameOverCode.GDBoule11Objects2= [];
gdjs.GameOverCode.GDBoule12Objects1= [];
gdjs.GameOverCode.GDBoule12Objects2= [];
gdjs.GameOverCode.GDBoule13Objects1= [];
gdjs.GameOverCode.GDBoule13Objects2= [];
gdjs.GameOverCode.GDBoule14Objects1= [];
gdjs.GameOverCode.GDBoule14Objects2= [];
gdjs.GameOverCode.GDBoule15Objects1= [];
gdjs.GameOverCode.GDBoule15Objects2= [];
gdjs.GameOverCode.GDBoule16Objects1= [];
gdjs.GameOverCode.GDBoule16Objects2= [];


gdjs.GameOverCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Retry"), gdjs.GameOverCode.GDRetryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCode.GDRetryObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCode.GDRetryObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCode.GDRetryObjects1[k] = gdjs.GameOverCode.GDRetryObjects1[i];
        ++k;
    }
}
gdjs.GameOverCode.GDRetryObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.GameOverCode.GDMenuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCode.GDMenuObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCode.GDMenuObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCode.GDMenuObjects1[k] = gdjs.GameOverCode.GDMenuObjects1[i];
        ++k;
    }
}
gdjs.GameOverCode.GDMenuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


};

gdjs.GameOverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();
try { if (gdjs.bb) gdjs.bb.onGameOver(runtimeScene); } catch (e) { console.error("[BB]", e); }

gdjs.GameOverCode.GDRetryObjects1.length = 0;
gdjs.GameOverCode.GDRetryObjects2.length = 0;
gdjs.GameOverCode.GDMenuObjects1.length = 0;
gdjs.GameOverCode.GDMenuObjects2.length = 0;
gdjs.GameOverCode.GDNewTextObjects1.length = 0;
gdjs.GameOverCode.GDNewTextObjects2.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameOverCode.GDBouleObjects1.length = 0;
gdjs.GameOverCode.GDBouleObjects2.length = 0;
gdjs.GameOverCode.GDBoule2Objects1.length = 0;
gdjs.GameOverCode.GDBoule2Objects2.length = 0;
gdjs.GameOverCode.GDBoule3Objects1.length = 0;
gdjs.GameOverCode.GDBoule3Objects2.length = 0;
gdjs.GameOverCode.GDBoule4Objects1.length = 0;
gdjs.GameOverCode.GDBoule4Objects2.length = 0;
gdjs.GameOverCode.GDBoule5Objects1.length = 0;
gdjs.GameOverCode.GDBoule5Objects2.length = 0;
gdjs.GameOverCode.GDBoule6Objects1.length = 0;
gdjs.GameOverCode.GDBoule6Objects2.length = 0;
gdjs.GameOverCode.GDBoule7Objects1.length = 0;
gdjs.GameOverCode.GDBoule7Objects2.length = 0;
gdjs.GameOverCode.GDBoule8Objects1.length = 0;
gdjs.GameOverCode.GDBoule8Objects2.length = 0;
gdjs.GameOverCode.GDBoule9Objects1.length = 0;
gdjs.GameOverCode.GDBoule9Objects2.length = 0;
gdjs.GameOverCode.GDBoule10Objects1.length = 0;
gdjs.GameOverCode.GDBoule10Objects2.length = 0;
gdjs.GameOverCode.GDBoule11Objects1.length = 0;
gdjs.GameOverCode.GDBoule11Objects2.length = 0;
gdjs.GameOverCode.GDBoule12Objects1.length = 0;
gdjs.GameOverCode.GDBoule12Objects2.length = 0;
gdjs.GameOverCode.GDBoule13Objects1.length = 0;
gdjs.GameOverCode.GDBoule13Objects2.length = 0;
gdjs.GameOverCode.GDBoule14Objects1.length = 0;
gdjs.GameOverCode.GDBoule14Objects2.length = 0;
gdjs.GameOverCode.GDBoule15Objects1.length = 0;
gdjs.GameOverCode.GDBoule15Objects2.length = 0;
gdjs.GameOverCode.GDBoule16Objects1.length = 0;
gdjs.GameOverCode.GDBoule16Objects2.length = 0;

gdjs.GameOverCode.eventsList0(runtimeScene);
gdjs.GameOverCode.GDRetryObjects1.length = 0;
gdjs.GameOverCode.GDRetryObjects2.length = 0;
gdjs.GameOverCode.GDMenuObjects1.length = 0;
gdjs.GameOverCode.GDMenuObjects2.length = 0;
gdjs.GameOverCode.GDNewTextObjects1.length = 0;
gdjs.GameOverCode.GDNewTextObjects2.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameOverCode.GDBouleObjects1.length = 0;
gdjs.GameOverCode.GDBouleObjects2.length = 0;
gdjs.GameOverCode.GDBoule2Objects1.length = 0;
gdjs.GameOverCode.GDBoule2Objects2.length = 0;
gdjs.GameOverCode.GDBoule3Objects1.length = 0;
gdjs.GameOverCode.GDBoule3Objects2.length = 0;
gdjs.GameOverCode.GDBoule4Objects1.length = 0;
gdjs.GameOverCode.GDBoule4Objects2.length = 0;
gdjs.GameOverCode.GDBoule5Objects1.length = 0;
gdjs.GameOverCode.GDBoule5Objects2.length = 0;
gdjs.GameOverCode.GDBoule6Objects1.length = 0;
gdjs.GameOverCode.GDBoule6Objects2.length = 0;
gdjs.GameOverCode.GDBoule7Objects1.length = 0;
gdjs.GameOverCode.GDBoule7Objects2.length = 0;
gdjs.GameOverCode.GDBoule8Objects1.length = 0;
gdjs.GameOverCode.GDBoule8Objects2.length = 0;
gdjs.GameOverCode.GDBoule9Objects1.length = 0;
gdjs.GameOverCode.GDBoule9Objects2.length = 0;
gdjs.GameOverCode.GDBoule10Objects1.length = 0;
gdjs.GameOverCode.GDBoule10Objects2.length = 0;
gdjs.GameOverCode.GDBoule11Objects1.length = 0;
gdjs.GameOverCode.GDBoule11Objects2.length = 0;
gdjs.GameOverCode.GDBoule12Objects1.length = 0;
gdjs.GameOverCode.GDBoule12Objects2.length = 0;
gdjs.GameOverCode.GDBoule13Objects1.length = 0;
gdjs.GameOverCode.GDBoule13Objects2.length = 0;
gdjs.GameOverCode.GDBoule14Objects1.length = 0;
gdjs.GameOverCode.GDBoule14Objects2.length = 0;
gdjs.GameOverCode.GDBoule15Objects1.length = 0;
gdjs.GameOverCode.GDBoule15Objects2.length = 0;
gdjs.GameOverCode.GDBoule16Objects1.length = 0;
gdjs.GameOverCode.GDBoule16Objects2.length = 0;


return;

}

gdjs['GameOverCode'] = gdjs.GameOverCode;
