gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDMenuObjects1= [];
gdjs.GameCode.GDMenuObjects2= [];
gdjs.GameCode.GDNewTiledSprite2Objects1= [];
gdjs.GameCode.GDNewTiledSprite2Objects2= [];
gdjs.GameCode.GDPauseObjects1= [];
gdjs.GameCode.GDPauseObjects2= [];
gdjs.GameCode.GDFlatDarkJoystickObjects1= [];
gdjs.GameCode.GDFlatDarkJoystickObjects2= [];
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1= [];
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects2= [];
gdjs.GameCode.GDPetite_9595sph_95232reObjects1= [];
gdjs.GameCode.GDPetite_9595sph_95232reObjects2= [];
gdjs.GameCode.GDNewTextObjects1= [];
gdjs.GameCode.GDNewTextObjects2= [];
gdjs.GameCode.GDTexteIAObjects1= [];
gdjs.GameCode.GDTexteIAObjects2= [];
gdjs.GameCode.GDNewTiledSpriteObjects1= [];
gdjs.GameCode.GDNewTiledSpriteObjects2= [];
gdjs.GameCode.GDBouleObjects1= [];
gdjs.GameCode.GDBouleObjects2= [];
gdjs.GameCode.GDBoule2Objects1= [];
gdjs.GameCode.GDBoule2Objects2= [];
gdjs.GameCode.GDBoule3Objects1= [];
gdjs.GameCode.GDBoule3Objects2= [];
gdjs.GameCode.GDBoule4Objects1= [];
gdjs.GameCode.GDBoule4Objects2= [];
gdjs.GameCode.GDBoule5Objects1= [];
gdjs.GameCode.GDBoule5Objects2= [];
gdjs.GameCode.GDBoule6Objects1= [];
gdjs.GameCode.GDBoule6Objects2= [];
gdjs.GameCode.GDBoule7Objects1= [];
gdjs.GameCode.GDBoule7Objects2= [];
gdjs.GameCode.GDBoule8Objects1= [];
gdjs.GameCode.GDBoule8Objects2= [];
gdjs.GameCode.GDBoule9Objects1= [];
gdjs.GameCode.GDBoule9Objects2= [];
gdjs.GameCode.GDBoule10Objects1= [];
gdjs.GameCode.GDBoule10Objects2= [];
gdjs.GameCode.GDBoule11Objects1= [];
gdjs.GameCode.GDBoule11Objects2= [];
gdjs.GameCode.GDBoule12Objects1= [];
gdjs.GameCode.GDBoule12Objects2= [];
gdjs.GameCode.GDBoule13Objects1= [];
gdjs.GameCode.GDBoule13Objects2= [];
gdjs.GameCode.GDBoule14Objects1= [];
gdjs.GameCode.GDBoule14Objects2= [];
gdjs.GameCode.GDBoule15Objects1= [];
gdjs.GameCode.GDBoule15Objects2= [];
gdjs.GameCode.GDBoule16Objects1= [];
gdjs.GameCode.GDBoule16Objects2= [];


gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDQuitter_95959595ou_95959595pasObjects1Objects = Hashtable.newFrom({"Quitter_ou_pas": gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBouleObjects1Objects = Hashtable.newFrom({"Boule": gdjs.GameCode.GDBouleObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects = Hashtable.newFrom({"NewTiledSprite2": gdjs.GameCode.GDNewTiledSprite2Objects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects = Hashtable.newFrom({"NewTiledSprite2": gdjs.GameCode.GDNewTiledSprite2Objects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBouleObjects1Objects = Hashtable.newFrom({"Boule": gdjs.GameCode.GDBouleObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects = Hashtable.newFrom({"NewTiledSprite2": gdjs.GameCode.GDNewTiledSprite2Objects1});
gdjs.GameCode.userFunc0xfd7530 = function GDJSInlineCode(runtimeScene) {
"use strict";
/* Logique de jeu remplacée par bb.js (original sauvegardé dans _original/code1.js) */
if (gdjs.bb && gdjs.bb.updateGame) gdjs.bb.updateGame(runtimeScene);
};
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
{for(var i = 0, len = gdjs.GameCode.GDBouleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBouleObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
{for(var i = 0, len = gdjs.GameCode.GDBouleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBouleObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
{for(var i = 0, len = gdjs.GameCode.GDBouleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBouleObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.GameCode.GDPauseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPauseObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPauseObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPauseObjects1[k] = gdjs.GameCode.GDPauseObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPauseObjects1.length = k;
if (isConditionTrue_0) {
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDQuitter_95959595ou_95959595pasObjects1Objects, 72, 491, "Question");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs.GameCode.GDNewTiledSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBouleObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBouleObjects1 */
/* Reuse gdjs.GameCode.GDNewTiledSprite2Objects1 */
{for(var i = 0, len = gdjs.GameCode.GDBouleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBouleObjects1[i].separateFromObjectsList(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
{for(var i = 0, len = gdjs.GameCode.GDBouleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBouleObjects1[i].getBehavior("Animation").setAnimationIndex(3);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Quitter_ou_pas"), gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i].IsYesClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[k] = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Quitter_ou_pas"), gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i].IsNoClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[k] = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Quitter_ou_pas"), gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1);
{for(var i = 0, len = gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs.GameCode.GDNewTiledSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBouleObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewTiledSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameOver", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Boule"), gdjs.GameCode.GDBouleObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.GameCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNewTextObjects1[i].putAroundObject((gdjs.GameCode.GDBouleObjects1.length !== 0 ? gdjs.GameCode.GDBouleObjects1[0] : null), 70, 270);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.GameCode.userFunc0xfd7530(runtimeScene);

}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDMenuObjects1.length = 0;
gdjs.GameCode.GDMenuObjects2.length = 0;
gdjs.GameCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.GameCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.GameCode.GDPauseObjects1.length = 0;
gdjs.GameCode.GDPauseObjects2.length = 0;
gdjs.GameCode.GDFlatDarkJoystickObjects1.length = 0;
gdjs.GameCode.GDFlatDarkJoystickObjects2.length = 0;
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length = 0;
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects2.length = 0;
gdjs.GameCode.GDPetite_9595sph_95232reObjects1.length = 0;
gdjs.GameCode.GDPetite_9595sph_95232reObjects2.length = 0;
gdjs.GameCode.GDNewTextObjects1.length = 0;
gdjs.GameCode.GDNewTextObjects2.length = 0;
gdjs.GameCode.GDTexteIAObjects1.length = 0;
gdjs.GameCode.GDTexteIAObjects2.length = 0;
gdjs.GameCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameCode.GDBouleObjects1.length = 0;
gdjs.GameCode.GDBouleObjects2.length = 0;
gdjs.GameCode.GDBoule2Objects1.length = 0;
gdjs.GameCode.GDBoule2Objects2.length = 0;
gdjs.GameCode.GDBoule3Objects1.length = 0;
gdjs.GameCode.GDBoule3Objects2.length = 0;
gdjs.GameCode.GDBoule4Objects1.length = 0;
gdjs.GameCode.GDBoule4Objects2.length = 0;
gdjs.GameCode.GDBoule5Objects1.length = 0;
gdjs.GameCode.GDBoule5Objects2.length = 0;
gdjs.GameCode.GDBoule6Objects1.length = 0;
gdjs.GameCode.GDBoule6Objects2.length = 0;
gdjs.GameCode.GDBoule7Objects1.length = 0;
gdjs.GameCode.GDBoule7Objects2.length = 0;
gdjs.GameCode.GDBoule8Objects1.length = 0;
gdjs.GameCode.GDBoule8Objects2.length = 0;
gdjs.GameCode.GDBoule9Objects1.length = 0;
gdjs.GameCode.GDBoule9Objects2.length = 0;
gdjs.GameCode.GDBoule10Objects1.length = 0;
gdjs.GameCode.GDBoule10Objects2.length = 0;
gdjs.GameCode.GDBoule11Objects1.length = 0;
gdjs.GameCode.GDBoule11Objects2.length = 0;
gdjs.GameCode.GDBoule12Objects1.length = 0;
gdjs.GameCode.GDBoule12Objects2.length = 0;
gdjs.GameCode.GDBoule13Objects1.length = 0;
gdjs.GameCode.GDBoule13Objects2.length = 0;
gdjs.GameCode.GDBoule14Objects1.length = 0;
gdjs.GameCode.GDBoule14Objects2.length = 0;
gdjs.GameCode.GDBoule15Objects1.length = 0;
gdjs.GameCode.GDBoule15Objects2.length = 0;
gdjs.GameCode.GDBoule16Objects1.length = 0;
gdjs.GameCode.GDBoule16Objects2.length = 0;

gdjs.GameCode.eventsList0(runtimeScene);
gdjs.GameCode.GDMenuObjects1.length = 0;
gdjs.GameCode.GDMenuObjects2.length = 0;
gdjs.GameCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.GameCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.GameCode.GDPauseObjects1.length = 0;
gdjs.GameCode.GDPauseObjects2.length = 0;
gdjs.GameCode.GDFlatDarkJoystickObjects1.length = 0;
gdjs.GameCode.GDFlatDarkJoystickObjects2.length = 0;
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects1.length = 0;
gdjs.GameCode.GDQuitter_9595ou_9595pasObjects2.length = 0;
gdjs.GameCode.GDPetite_9595sph_95232reObjects1.length = 0;
gdjs.GameCode.GDPetite_9595sph_95232reObjects2.length = 0;
gdjs.GameCode.GDNewTextObjects1.length = 0;
gdjs.GameCode.GDNewTextObjects2.length = 0;
gdjs.GameCode.GDTexteIAObjects1.length = 0;
gdjs.GameCode.GDTexteIAObjects2.length = 0;
gdjs.GameCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameCode.GDBouleObjects1.length = 0;
gdjs.GameCode.GDBouleObjects2.length = 0;
gdjs.GameCode.GDBoule2Objects1.length = 0;
gdjs.GameCode.GDBoule2Objects2.length = 0;
gdjs.GameCode.GDBoule3Objects1.length = 0;
gdjs.GameCode.GDBoule3Objects2.length = 0;
gdjs.GameCode.GDBoule4Objects1.length = 0;
gdjs.GameCode.GDBoule4Objects2.length = 0;
gdjs.GameCode.GDBoule5Objects1.length = 0;
gdjs.GameCode.GDBoule5Objects2.length = 0;
gdjs.GameCode.GDBoule6Objects1.length = 0;
gdjs.GameCode.GDBoule6Objects2.length = 0;
gdjs.GameCode.GDBoule7Objects1.length = 0;
gdjs.GameCode.GDBoule7Objects2.length = 0;
gdjs.GameCode.GDBoule8Objects1.length = 0;
gdjs.GameCode.GDBoule8Objects2.length = 0;
gdjs.GameCode.GDBoule9Objects1.length = 0;
gdjs.GameCode.GDBoule9Objects2.length = 0;
gdjs.GameCode.GDBoule10Objects1.length = 0;
gdjs.GameCode.GDBoule10Objects2.length = 0;
gdjs.GameCode.GDBoule11Objects1.length = 0;
gdjs.GameCode.GDBoule11Objects2.length = 0;
gdjs.GameCode.GDBoule12Objects1.length = 0;
gdjs.GameCode.GDBoule12Objects2.length = 0;
gdjs.GameCode.GDBoule13Objects1.length = 0;
gdjs.GameCode.GDBoule13Objects2.length = 0;
gdjs.GameCode.GDBoule14Objects1.length = 0;
gdjs.GameCode.GDBoule14Objects2.length = 0;
gdjs.GameCode.GDBoule15Objects1.length = 0;
gdjs.GameCode.GDBoule15Objects2.length = 0;
gdjs.GameCode.GDBoule16Objects1.length = 0;
gdjs.GameCode.GDBoule16Objects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
