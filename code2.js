gdjs.PersosCode = {};
gdjs.PersosCode.localVariables = [];
gdjs.PersosCode.idToCallbackMap = new Map();
gdjs.PersosCode.GDNewSpriteObjects1= [];
gdjs.PersosCode.GDNewSpriteObjects2= [];
gdjs.PersosCode.GDSelect_9595buttonObjects1= [];
gdjs.PersosCode.GDSelect_9595buttonObjects2= [];
gdjs.PersosCode.GDSelectedObjects1= [];
gdjs.PersosCode.GDSelectedObjects2= [];
gdjs.PersosCode.GDSelect_9595button2Objects1= [];
gdjs.PersosCode.GDSelect_9595button2Objects2= [];
gdjs.PersosCode.GDSelect_9595button3Objects1= [];
gdjs.PersosCode.GDSelect_9595button3Objects2= [];
gdjs.PersosCode.GDNewSprite2Objects1= [];
gdjs.PersosCode.GDNewSprite2Objects2= [];
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1= [];
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects2= [];
gdjs.PersosCode.GDNewSprite3Objects1= [];
gdjs.PersosCode.GDNewSprite3Objects2= [];
gdjs.PersosCode.GDYellowSmoothKeyObjects1= [];
gdjs.PersosCode.GDYellowSmoothKeyObjects2= [];
gdjs.PersosCode.GDSelect_9595button4Objects1= [];
gdjs.PersosCode.GDSelect_9595button4Objects2= [];
gdjs.PersosCode.GDNewSprite4Objects1= [];
gdjs.PersosCode.GDNewSprite4Objects2= [];
gdjs.PersosCode.GDNewTiledSpriteObjects1= [];
gdjs.PersosCode.GDNewTiledSpriteObjects2= [];
gdjs.PersosCode.GDBouleObjects1= [];
gdjs.PersosCode.GDBouleObjects2= [];
gdjs.PersosCode.GDBoule2Objects1= [];
gdjs.PersosCode.GDBoule2Objects2= [];
gdjs.PersosCode.GDBoule3Objects1= [];
gdjs.PersosCode.GDBoule3Objects2= [];
gdjs.PersosCode.GDBoule4Objects1= [];
gdjs.PersosCode.GDBoule4Objects2= [];
gdjs.PersosCode.GDBoule5Objects1= [];
gdjs.PersosCode.GDBoule5Objects2= [];
gdjs.PersosCode.GDBoule6Objects1= [];
gdjs.PersosCode.GDBoule6Objects2= [];
gdjs.PersosCode.GDBoule7Objects1= [];
gdjs.PersosCode.GDBoule7Objects2= [];
gdjs.PersosCode.GDBoule8Objects1= [];
gdjs.PersosCode.GDBoule8Objects2= [];
gdjs.PersosCode.GDBoule9Objects1= [];
gdjs.PersosCode.GDBoule9Objects2= [];
gdjs.PersosCode.GDBoule10Objects1= [];
gdjs.PersosCode.GDBoule10Objects2= [];
gdjs.PersosCode.GDBoule11Objects1= [];
gdjs.PersosCode.GDBoule11Objects2= [];
gdjs.PersosCode.GDBoule12Objects1= [];
gdjs.PersosCode.GDBoule12Objects2= [];
gdjs.PersosCode.GDBoule13Objects1= [];
gdjs.PersosCode.GDBoule13Objects2= [];
gdjs.PersosCode.GDBoule14Objects1= [];
gdjs.PersosCode.GDBoule14Objects2= [];
gdjs.PersosCode.GDBoule15Objects1= [];
gdjs.PersosCode.GDBoule15Objects2= [];
gdjs.PersosCode.GDBoule16Objects1= [];
gdjs.PersosCode.GDBoule16Objects2= [];


gdjs.PersosCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Select_button"), gdjs.PersosCode.GDSelect_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PersosCode.GDSelect_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.PersosCode.GDSelect_9595buttonObjects1[k] = gdjs.PersosCode.GDSelect_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.PersosCode.GDSelect_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PersosCode.GDSelect_9595buttonObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Select_button2"), gdjs.PersosCode.GDSelect_9595button2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button3"), gdjs.PersosCode.GDSelect_9595button3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button4"), gdjs.PersosCode.GDSelect_9595button4Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595buttonObjects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button2Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(1);
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button3Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(1);
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button4Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("skin", "skin", 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Select_button2"), gdjs.PersosCode.GDSelect_9595button2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PersosCode.GDSelect_9595button2Objects1.length;i<l;++i) {
    if ( gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.PersosCode.GDSelect_9595button2Objects1[k] = gdjs.PersosCode.GDSelect_9595button2Objects1[i];
        ++k;
    }
}
gdjs.PersosCode.GDSelect_9595button2Objects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button"), gdjs.PersosCode.GDSelect_9595buttonObjects1);
/* Reuse gdjs.PersosCode.GDSelect_9595button2Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Select_button3"), gdjs.PersosCode.GDSelect_9595button3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button4"), gdjs.PersosCode.GDSelect_9595button4Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button2Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595buttonObjects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(2);
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button3Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(2);
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button4Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(2);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("skin", "skin", 2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Large_Exit_Button"), gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1.length;i<l;++i) {
    if ( gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1[k] = gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1[i];
        ++k;
    }
}
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Select_button3"), gdjs.PersosCode.GDSelect_9595button3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PersosCode.GDSelect_9595button3Objects1.length;i<l;++i) {
    if ( gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.PersosCode.GDSelect_9595button3Objects1[k] = gdjs.PersosCode.GDSelect_9595button3Objects1[i];
        ++k;
    }
}
gdjs.PersosCode.GDSelect_9595button3Objects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button"), gdjs.PersosCode.GDSelect_9595buttonObjects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button2"), gdjs.PersosCode.GDSelect_9595button2Objects1);
/* Reuse gdjs.PersosCode.GDSelect_9595button3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Select_button4"), gdjs.PersosCode.GDSelect_9595button4Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button3Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595buttonObjects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button2Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(3);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(3);
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button4Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(3);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("skin", "skin", 3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button"), gdjs.PersosCode.GDSelect_9595buttonObjects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595buttonObjects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button2"), gdjs.PersosCode.GDSelect_9595button2Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button2Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button3"), gdjs.PersosCode.GDSelect_9595button3Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button3Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Select_button4"), gdjs.PersosCode.GDSelect_9595button4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PersosCode.GDSelect_9595button4Objects1.length;i<l;++i) {
    if ( gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.PersosCode.GDSelect_9595button4Objects1[k] = gdjs.PersosCode.GDSelect_9595button4Objects1[i];
        ++k;
    }
}
gdjs.PersosCode.GDSelect_9595button4Objects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button"), gdjs.PersosCode.GDSelect_9595buttonObjects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button2"), gdjs.PersosCode.GDSelect_9595button2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Select_button3"), gdjs.PersosCode.GDSelect_9595button3Objects1);
/* Reuse gdjs.PersosCode.GDSelect_9595button4Objects1 */
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button4Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button3Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button3Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button2Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595buttonObjects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(4);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(4);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("skin", "skin", 4);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Select_button4"), gdjs.PersosCode.GDSelect_9595button4Objects1);
{for(var i = 0, len = gdjs.PersosCode.GDSelect_9595button4Objects1.length ;i < len;++i) {
    gdjs.PersosCode.GDSelect_9595button4Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("skin", "skin", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("skin", "skin", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(1));
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.PersosCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PersosCode.GDNewSpriteObjects1.length = 0;
gdjs.PersosCode.GDNewSpriteObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595buttonObjects1.length = 0;
gdjs.PersosCode.GDSelect_9595buttonObjects2.length = 0;
gdjs.PersosCode.GDSelectedObjects1.length = 0;
gdjs.PersosCode.GDSelectedObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595button2Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button2Objects2.length = 0;
gdjs.PersosCode.GDSelect_9595button3Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button3Objects2.length = 0;
gdjs.PersosCode.GDNewSprite2Objects1.length = 0;
gdjs.PersosCode.GDNewSprite2Objects2.length = 0;
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1.length = 0;
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects2.length = 0;
gdjs.PersosCode.GDNewSprite3Objects1.length = 0;
gdjs.PersosCode.GDNewSprite3Objects2.length = 0;
gdjs.PersosCode.GDYellowSmoothKeyObjects1.length = 0;
gdjs.PersosCode.GDYellowSmoothKeyObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595button4Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button4Objects2.length = 0;
gdjs.PersosCode.GDNewSprite4Objects1.length = 0;
gdjs.PersosCode.GDNewSprite4Objects2.length = 0;
gdjs.PersosCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.PersosCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.PersosCode.GDBouleObjects1.length = 0;
gdjs.PersosCode.GDBouleObjects2.length = 0;
gdjs.PersosCode.GDBoule2Objects1.length = 0;
gdjs.PersosCode.GDBoule2Objects2.length = 0;
gdjs.PersosCode.GDBoule3Objects1.length = 0;
gdjs.PersosCode.GDBoule3Objects2.length = 0;
gdjs.PersosCode.GDBoule4Objects1.length = 0;
gdjs.PersosCode.GDBoule4Objects2.length = 0;
gdjs.PersosCode.GDBoule5Objects1.length = 0;
gdjs.PersosCode.GDBoule5Objects2.length = 0;
gdjs.PersosCode.GDBoule6Objects1.length = 0;
gdjs.PersosCode.GDBoule6Objects2.length = 0;
gdjs.PersosCode.GDBoule7Objects1.length = 0;
gdjs.PersosCode.GDBoule7Objects2.length = 0;
gdjs.PersosCode.GDBoule8Objects1.length = 0;
gdjs.PersosCode.GDBoule8Objects2.length = 0;
gdjs.PersosCode.GDBoule9Objects1.length = 0;
gdjs.PersosCode.GDBoule9Objects2.length = 0;
gdjs.PersosCode.GDBoule10Objects1.length = 0;
gdjs.PersosCode.GDBoule10Objects2.length = 0;
gdjs.PersosCode.GDBoule11Objects1.length = 0;
gdjs.PersosCode.GDBoule11Objects2.length = 0;
gdjs.PersosCode.GDBoule12Objects1.length = 0;
gdjs.PersosCode.GDBoule12Objects2.length = 0;
gdjs.PersosCode.GDBoule13Objects1.length = 0;
gdjs.PersosCode.GDBoule13Objects2.length = 0;
gdjs.PersosCode.GDBoule14Objects1.length = 0;
gdjs.PersosCode.GDBoule14Objects2.length = 0;
gdjs.PersosCode.GDBoule15Objects1.length = 0;
gdjs.PersosCode.GDBoule15Objects2.length = 0;
gdjs.PersosCode.GDBoule16Objects1.length = 0;
gdjs.PersosCode.GDBoule16Objects2.length = 0;

gdjs.PersosCode.eventsList0(runtimeScene);
gdjs.PersosCode.GDNewSpriteObjects1.length = 0;
gdjs.PersosCode.GDNewSpriteObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595buttonObjects1.length = 0;
gdjs.PersosCode.GDSelect_9595buttonObjects2.length = 0;
gdjs.PersosCode.GDSelectedObjects1.length = 0;
gdjs.PersosCode.GDSelectedObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595button2Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button2Objects2.length = 0;
gdjs.PersosCode.GDSelect_9595button3Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button3Objects2.length = 0;
gdjs.PersosCode.GDNewSprite2Objects1.length = 0;
gdjs.PersosCode.GDNewSprite2Objects2.length = 0;
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects1.length = 0;
gdjs.PersosCode.GDLarge_9595Exit_9595ButtonObjects2.length = 0;
gdjs.PersosCode.GDNewSprite3Objects1.length = 0;
gdjs.PersosCode.GDNewSprite3Objects2.length = 0;
gdjs.PersosCode.GDYellowSmoothKeyObjects1.length = 0;
gdjs.PersosCode.GDYellowSmoothKeyObjects2.length = 0;
gdjs.PersosCode.GDSelect_9595button4Objects1.length = 0;
gdjs.PersosCode.GDSelect_9595button4Objects2.length = 0;
gdjs.PersosCode.GDNewSprite4Objects1.length = 0;
gdjs.PersosCode.GDNewSprite4Objects2.length = 0;
gdjs.PersosCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.PersosCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.PersosCode.GDBouleObjects1.length = 0;
gdjs.PersosCode.GDBouleObjects2.length = 0;
gdjs.PersosCode.GDBoule2Objects1.length = 0;
gdjs.PersosCode.GDBoule2Objects2.length = 0;
gdjs.PersosCode.GDBoule3Objects1.length = 0;
gdjs.PersosCode.GDBoule3Objects2.length = 0;
gdjs.PersosCode.GDBoule4Objects1.length = 0;
gdjs.PersosCode.GDBoule4Objects2.length = 0;
gdjs.PersosCode.GDBoule5Objects1.length = 0;
gdjs.PersosCode.GDBoule5Objects2.length = 0;
gdjs.PersosCode.GDBoule6Objects1.length = 0;
gdjs.PersosCode.GDBoule6Objects2.length = 0;
gdjs.PersosCode.GDBoule7Objects1.length = 0;
gdjs.PersosCode.GDBoule7Objects2.length = 0;
gdjs.PersosCode.GDBoule8Objects1.length = 0;
gdjs.PersosCode.GDBoule8Objects2.length = 0;
gdjs.PersosCode.GDBoule9Objects1.length = 0;
gdjs.PersosCode.GDBoule9Objects2.length = 0;
gdjs.PersosCode.GDBoule10Objects1.length = 0;
gdjs.PersosCode.GDBoule10Objects2.length = 0;
gdjs.PersosCode.GDBoule11Objects1.length = 0;
gdjs.PersosCode.GDBoule11Objects2.length = 0;
gdjs.PersosCode.GDBoule12Objects1.length = 0;
gdjs.PersosCode.GDBoule12Objects2.length = 0;
gdjs.PersosCode.GDBoule13Objects1.length = 0;
gdjs.PersosCode.GDBoule13Objects2.length = 0;
gdjs.PersosCode.GDBoule14Objects1.length = 0;
gdjs.PersosCode.GDBoule14Objects2.length = 0;
gdjs.PersosCode.GDBoule15Objects1.length = 0;
gdjs.PersosCode.GDBoule15Objects2.length = 0;
gdjs.PersosCode.GDBoule16Objects1.length = 0;
gdjs.PersosCode.GDBoule16Objects2.length = 0;


return;

}

gdjs['PersosCode'] = gdjs.PersosCode;
