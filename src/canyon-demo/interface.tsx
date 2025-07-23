import "./styles.css";
// import React from "react";
import * as React from 'react';
import * as THREE from "three"
// import Stats from 'three/examples/jsm/libs/stats.module';

// progress tracking
var filesInProgress = {};
var allTotal = 0;
var allLoaded = 0;

export class DemoInterface extends React.Component<any, any> {

    progressBarRef: any = React.createRef();
    containerRef: any = React.createRef();
    loadingRef: any = React.createRef();
    progressloadedRef: any = React.createRef();
    fpsRef: any = React.createRef();
    statsRef: any = React.createRef();

    // static stats = new (Stats as any)();

    static loadingElt;
    static progressBarElt;
    static progressLoadedElt;
    static fpsElt;

    static clock = new THREE.Clock();
    static loaded = false;
    static loadCounter = 0;
    static lastFPS = 0;

    constructor(props) {
        super(props);
        // this.progressBarRef = React.createRef();
        // this.containerRef = React.createRef();
        // this.loadingRef = React.createRef();
        // this.progressloadedRef = React.createRef();
        // this.fpsEltRef = React.createRef();
    }

    componentDidMount() {
        // Stats
        // this.statsRef.current = DemoInterface.stats.domElement;
        // this.statsRef.current.style.position = 'absolute';
        // this.statsRef.current.style.top = '8px';
        // this.statsRef.current.style.zIndex = 100;

        // this.statsRef.current = this.statsRef.current
        // container.appendChild(stats.domElement);
        DemoInterface.progressBarElt = this.progressBarRef.current;
        DemoInterface.fpsElt = this.fpsRef.current;
        DemoInterface.progressLoadedElt = this.progressloadedRef.current;
        DemoInterface.loadingElt = this.loadingRef.current;
        console.log("[DemoInterface] ready");
    }

    static checkStatus = () => {
        if (!DemoInterface.loaded) {
            DemoInterface.loadCounter += 1;

            if (DemoInterface.loadCounter > 7) {
                DemoInterface.loaded = true;
                DemoInterface.loadingElt.style.display = "none";
            }
        }
    }

    static updateProgress(message) {

        var url = message.url;
        var total = message.total;
        var loaded = message.loaded;

        if (filesInProgress[url] === undefined) {
            filesInProgress[url] = {
                "total": 0,
                "loaded": 0
            };
        }

        filesInProgress[url].loaded = loaded;
        filesInProgress[url].total = total;

        allLoaded = 0;
        allTotal = 0;

        for (var f in filesInProgress) {

            var file = filesInProgress[f];

            allLoaded += file.loaded;
            allTotal += file.total;

            //console.log( "file", f, "loaded", file.loaded, "total", file.total );

        }

        allTotal = Math.min(allTotal, 21281112);

        DemoInterface.progressLoadedElt.style.width = Math.round((allLoaded / allTotal) * 700) + "px";

        //console.log( "loaded", allLoaded, "total", allTotal );

    };

    static refreshPhysicsFPS(physFps) {
        var now = Date.now();

        if (now - DemoInterface.lastFPS > 333) {
            DemoInterface.fpsElt.innerHTML = physFps;
            DemoInterface.lastFPS = now;
        }
    }

    render() {
        return <>
            <div ref={this.loadingRef} id="loading">Loading ...</div>
            <div id="info">
                <div id="physicsFPS"><span ref={this.fpsRef} className="number" id="nFPS">0</span> FPS (physics)</div>
                <div id="stats" ref={this.statsRef} />
            </div>
            <div ref={this.containerRef} id="container"></div>
            <div ref={this.progressBarRef} id="progressbar">
                <div ref={this.progressloadedRef} id="progressloaded">
                </div>
            </div>
        </>;
    }
}