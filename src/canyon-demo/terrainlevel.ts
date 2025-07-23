import * as THREE from "three"
import { DoubleSide } from "three";
import { DemoInterface } from "./interface";
import { LightSystem } from "./lights";
// import { XG } from "../libs/xg.min.rgba";
import { XG } from "./lib/XG.mod";
// import { sand } from "../../three-resources/catalogs/Textures";

var LEVEL_SCALE = 0.1;
var levelGeometries = [];

export function addTerrain(scene, physicsGateCallback) {

    var url = "models/ctm/atomic/atomic_crn.js";
    //var url = "models/bsp/atomic/ctm/atomic_crn.js";

    var callbackGeometriesLoaded = function (geometries, materials) {

        materials[227].alphaTest = 0.5;
        materials[232].alphaTest = 0.5;
        materials[249].alphaTest = 0.5;

        materials[232].side = DoubleSide;


        // windows
        materials[222].transparent = true;
        materials[222].shininess = 1024;
        materials[222].bumpScale = 0.1;

        // road
        materials[46].shininess = 0.00125;

        var glossMap = XG.ImageUtils.loadTexture("models/ctm/atomic/atomic_material_206_shininess.jpg");
        // var glossMap = XG.ImageUtils.loadTexture("models/ctm/atomic/atomic_material_206_shininess.jpg");
        glossMap.wrapS = glossMap.wrapT = THREE.RepeatWrapping;

        materials[46].glossMap = glossMap;

        // hills
        var hillShininess = 1;
        var hillBump = 0.9;

        materials[40].shininess = hillShininess;
        materials[41].shininess = hillShininess;
        materials[47].shininess = hillShininess;
        materials[76].shininess = hillShininess;
        materials[77].shininess = hillShininess;
        materials[79].shininess = hillShininess;
        materials[81].shininess = hillShininess;
        materials[250].shininess = hillShininess;
        materials[251].shininess = hillShininess;
        materials[252].shininess = hillShininess;
        materials[253].shininess = hillShininess;
        materials[254].shininess = hillShininess;

        materials[40].bumpScale = hillBump;
        materials[41].bumpScale = hillBump;
        materials[47].bumpScale = hillBump;
        materials[76].bumpScale = hillBump;
        materials[77].bumpScale = hillBump;
        materials[79].bumpScale = hillBump;
        materials[81].bumpScale = hillBump;
        materials[250].bumpScale = hillBump;
        materials[251].bumpScale = hillBump;
        materials[252].bumpScale = hillBump;
        materials[253].bumpScale = hillBump;
        materials[254].bumpScale = hillBump;

        // houses
        materials[255].side = DoubleSide;
        materials[256].side = DoubleSide;
        materials[257].side = DoubleSide;

        // trees
        materials[258].alphaTest = 0.5;
        materials[258].side = DoubleSide;
        materials[258].shininess = 1;

        materials[280].alphaTest = 0.5;
        materials[280].side = DoubleSide;
        materials[280].shininess = 1;

        materials[338].alphaTest = 0.5;
        materials[338].side = DoubleSide;
        materials[338].shininess = 1;

        materials[339].alphaTest = 0.5;
        materials[339].side = DoubleSide;
        materials[339].shininess = 1;

        // towers
        materials[261].shininess = 1;
        materials[264].shininess = 1;

        // town gate
        materials[320].alphaTest = 0.5;
        materials[320].side = DoubleSide;

        // town tree
        materials[325].alphaTest = 0.5;
        materials[325].side = DoubleSide;

        //materials[ 257 ].color.setHSV( 0, 1, 1 );

        for (var i = 0, il = geometries.length; i < il; i++) {

            var geometry = geometries[i];
            geometry.dynamic = true;

            let material = materials[i];
            // material.map = material.map.image ? material.map : sand(1)
            var mesh = new XG.Mesh(geometry, material);

            var s = LEVEL_SCALE;
            mesh.scale.set(s, s, s);
            mesh.position.set(150, 12779.2626953125 * s - 55, 400)
            // mesh.position.y = 12779.2626953125 * s - 55;
            // mesh.position.x = 150;
            // mesh.position.z = 400;

            mesh.castShadow = true;
            mesh.receiveShadow = true;

            scene.add(mesh);

            levelGeometries.push([geometry, mesh]);

            geometry.computeBoundingBox();
            // var dimensions = geometry.boundingBox.max.clone().sub(geometry.boundingBox.min);
            //console.log( "boundingBox", Math.max( dimensions.x, Math.max( dimensions.y, dimensions.z ) ) );

            // recenter pieces

            if (1) {

                var boundingBox = geometry.boundingBox;

                var center = boundingBox.min.clone();
                center = XG.patched ? center.add(boundingBox.max) : center.addSelf(boundingBox.max);
                center.multiplyScalar(-0.5);

                var translate = new XG.Matrix4();
                XG.patched ? translate.makeTranslation(...center.toArray()) : translate.makeTranslation(center);

                geometry.applyMatrix(translate);
                geometry.computeBoundingSphere();

                center.multiplyScalar(s);
                XG.patched ? mesh.position.sub(center) : mesh.position.subSelf(center);

            }

        }

        physicsGateCallback();

        LightSystem.lightProbesUpdate();

    };

    var callbackAllLoaded = function (geometries, materials) {
        XG.patched && callbackGeometriesLoaded(geometries, materials);

        DemoInterface.checkStatus();
        LightSystem.lightProbesUpdate();
        DemoInterface.progressBarElt.style.display = "none";
    };

    var parameters = {
        "callbackGeometriesLoaded": callbackGeometriesLoaded,
        "callbackProgress": DemoInterface.updateProgress
    };

    var loader = new XG.CTMLoader();
    loader.loadParts(url, callbackAllLoaded, parameters);

}


export const addLevel = (shapes, objects) => {
    var scale = LEVEL_SCALE;

    var totalTriangles = 0;

    for (var i = 0, il = levelGeometries.length; i < il; i++) {

        var id = shapes.length;

        var info = levelGeometries[i];

        var geometry = info[0];
        var mesh = info[1];

        var index = geometry.attributes["index"];

        if (index) {

            var positions = geometry.attributes["position"].array;
            var indices = geometry.attributes["index"].array;

            var shape: any = {

                "id": id,
                "type": "triangleMesh",

                "indexedTriangles": true,
                "use32bitIndices": true,

                "vertices": positions,
                "indices": indices,

                "scale": scale

            };

            var numTriangles = indices.length / 3;

        } else {

            var positions = geometry.attributes["position"].array;

            var shape: any = {

                "id": id,
                "type": "triangleMesh",

                "indexedTriangles": false,

                "vertices": positions,

                "scale": scale

            };

            var numTriangles = positions.length / 9;

        }

        totalTriangles += numTriangles;

        //console.log( "meshTriangles", numTriangles );

        shapes.push(shape);

        var physicsProperties = {

            "shapeId": shape.id,
            "mass": 0

        };

        mesh.properties.physics = physicsProperties;
        objects.push(mesh);

    }

    console.log("map triangles", totalTriangles);
}