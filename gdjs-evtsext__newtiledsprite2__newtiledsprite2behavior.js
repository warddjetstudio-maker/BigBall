
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior = gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior || {};

/**
 * Behavior generated from 
 */
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior = class NewTiledSprite2Behavior extends gdjs.RuntimeBehavior {
  constructor(instanceContainer, behaviorData, owner) {
    super(instanceContainer, behaviorData, owner);
    this._runtimeScene = instanceContainer;

    this._onceTriggers = new gdjs.OnceTriggers();
    this._behaviorData = {};
    this._sharedData = gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.getSharedData(
      instanceContainer,
      behaviorData.name
    );
    
  }

  // Hot-reload:
  applyBehaviorOverriding(behaviorOverriding) {
    

    return true;
  }

  // Network sync:
  getNetworkSyncData(syncOptions) {
    return {
      ...super.getNetworkSyncData(syncOptions),
      props: {
        
      }
    };
  }
  updateFromNetworkSyncData(networkSyncData, options) {
    super.updateFromNetworkSyncData(networkSyncData, options);
    
  }

  // Properties:
  
}

/**
 * Shared data generated from 
 */
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.SharedData = class NewTiledSprite2BehaviorSharedData {
  constructor(sharedData) {
    
  }
  
  // Shared properties:
  
}

gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.getSharedData = function(instanceContainer, behaviorName) {
  if (!instanceContainer._NewTiledSprite2_NewTiledSprite2BehaviorSharedData) {
    const initialData = instanceContainer.getInitialSharedDataForBehavior(
      behaviorName
    );
    instanceContainer._NewTiledSprite2_NewTiledSprite2BehaviorSharedData = new gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.SharedData(
      initialData
    );
  }
  return instanceContainer._NewTiledSprite2_NewTiledSprite2BehaviorSharedData;
}

// Methods:
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext = {};
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.idToCallbackMap = new Map();
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects1= [];
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects2= [];


gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEvents = function(parentEventsFunctionContext) {
this._onceTriggers.startNewFrame();
var that = this;
var runtimeScene = this._runtimeScene;
let scopeInstanceContainer = null;
var thisObjectList = [this.owner];
var Object = Hashtable.newFrom({Object: thisObjectList});
var Behavior = this.name;
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
},
  _objectArraysMap: {
"Object": thisObjectList
},
  _behaviorNamesMap: {
"Behavior": Behavior
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("NewTiledSprite2"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("NewTiledSprite2"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return that._onceTriggers; }
};

gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects2.length = 0;

gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior.prototype.doStepPreEventsContext.GDObjectObjects2.length = 0;


return;
}


gdjs.registerBehavior("NewTiledSprite2::NewTiledSprite2Behavior", gdjs.evtsExt__NewTiledSprite2__NewTiledSprite2Behavior.NewTiledSprite2Behavior);
