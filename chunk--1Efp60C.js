import{B as te,C as Zb,F as my,M as kd,P as ma,S as Xb,T as _d,W as yv,_ as Tv,a as Ac,f as Kb,g as Qw,h as My,i as Aa,k as iS,l as FS,n as h,o as Ad,t as Ri,u as Jb,v as Ty,w as _S,x as Wt,y as Wb,z as p}from"./main-NHBEPZDL.js";import{t as l}from"./chunk-WA3GR-rQ.js";var H=()=>[`/api/matter-state`];function R(i,o){i&1&&(ma(0,`section`,4)(1,`h3`),_S(2,`Notes`),Ad(),Aa(3,`markdown`,5),Ad()),i&2&&(Qw(3),my(`data`,o))}function j(i,o){i&1&&(ma(0,`span`),_S(1,`, `),Ad())}function L(i,o){if(i&1&&(ma(0,`span`)(1,`code`),_S(2),Ad(),Wb(3,j,2,0,`span`),Ad()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;Qw(2),Ty(e),Qw(),Zb(l!==s-1?3:-1)}}function B(i,o){i&1&&(ma(0,`span`),_S(1,`, `),Ad())}function W(i,o){if(i&1&&(ma(0,`span`)(1,`code`),_S(2),Ad(),Wb(3,B,2,0,`span`),Ad()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;Qw(2),Ty(e),Qw(),Zb(l!==s-1?3:-1)}}function U(i,o){if(i&1&&(ma(0,`p`,13)(1,`strong`),_S(2,`Commands:`),Ad(),_S(3,`\xA0 `),Xb(4,W,4,2,`span`,null,Kb),Ad()),i&2){let e=iS().$implicit;Qw(4),Jb(e.commands)}}function q(i,o){i&1&&(ma(0,`p`,13)(1,`em`),_S(2,`This cluster takes no commands — it only reports state.`),Ad()())}function G(i,o){if(i&1&&(ma(0,`div`,7)(1,`h4`)(2,`code`),_S(3),Ad()(),ma(4,`p`,13)(5,`strong`),_S(6,`Attributes:`),Ad(),_S(7,`\xA0 `),Xb(8,L,4,2,`span`,null,Kb),Ad(),Wb(10,U,6,0,`p`,13)(11,q,3,0,`p`,13),Ad()),i&2){let e=o.$implicit;Qw(3),kd(`api.matter.clusterNames.`,e.name),Qw(5),Jb(e.attributes),Qw(2),Zb(e.commands.length?10:11)}}function O(i,o){if(i&1&&(ma(0,`section`)(1,`h3`),_S(2,`Clusters`),Ad(),ma(3,`p`),_S(4,` The clusters this device type carries. `),ma(5,`strong`),_S(6,`Attributes`),Ad(),_S(7,` are the values you push with `),ma(8,`a`,6),_S(9,`updateAccessoryState()`),Ad(),_S(10,`, and `),ma(11,`strong`),_S(12,`commands`),Ad(),_S(13,` are what a controller sends you, which you answer with a handler. `),Ad(),Xb(14,G,12,2,`div`,7,Kb),ma(16,`div`,8)(17,`div`,9)(18,`h4`,10)(19,`span`,11),Aa(20,`i`,12),Ad(),_S(21,` Note `),Ad(),_S(22,` Every endpoint also carries the `),ma(23,`code`),_S(24,`Identify`),Ad(),_S(25,`, `),ma(26,`code`),_S(27,`Groups`),Ad(),_S(28,`, `),ma(29,`code`),_S(30,`Descriptor`),Ad(),_S(31,` and `),ma(32,`code`),_S(33,`ScenesManagement`),Ad(),_S(34,` clusters. They are handled by Homebridge and are not usually set by a plugin, so they are not listed here. `),Ad()()()),i&2){let e=iS();Qw(8),my(`routerLink`,FS(1,H)),Qw(6),Jb(e.clusters)}}function Q(i,o){if(i&1&&(ma(0,`div`,14)(1,`div`,9)(2,`h4`,10)(3,`span`,11),Aa(4,`i`,12),Ad(),_S(5,` Note `),Ad(),_S(6),Ad()()),i&2){let e=iS(2);Qw(6),kd(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.name,`" Homebridge plugin. `)}}function z(i,o){if(i&1&&(ma(0,`section`)(1,`h3`),_S(2,`Example`),Ad(),Wb(3,Q,7,1,`div`,14),ma(4,`div`,2),Aa(5,`pre`,3),Ad()()),i&2){let e=iS(2);Qw(3),Zb(e.exampleIsHandWritten()?-1:3),Qw(2),my(`appPrism`,o)}}function J(i,o){if(i&1&&(ma(0,`article`,0)(1,`header`,1)(2,`h1`),_S(3),Ad(),ma(4,`p`),_S(5),Ad()(),ma(6,`section`)(7,`h3`),_S(8,`Usage`),Ad(),ma(9,`p`),_S(10,`Pass this device type when registering the accessory:`),Ad(),ma(11,`div`,2),Aa(12,`pre`,3),Ad()(),Wb(13,R,4,1,`section`,4),Wb(14,O,35,2,`section`),Wb(15,z,6,2,`section`),Ad()),i&2){let e,l,s=o,m=iS();Qw(3),kd(` `,s.name,` `),Qw(2),My(` Matter device type: `,s.matterName,` (`,s.deviceTypeHex,`) · revision `,s.deviceRevision,` `),Qw(7),my(`appPrism`,`deviceType: api.matter.deviceTypes.${s.name},`),Qw(),Zb((e=m.notes())?13:-1,e),Qw(),Zb(s.clusters.length?14:-1),Qw(),Zb((l=m.exampleCode())?15:-1,l)}}var oe=(()=>{class i{constructor(){this.currentRoute=p(Wt),this.matterService=p(h),this.titleService=p(Tv),this.httpClient=p(yv),this.deviceTypeName=te(``),this.deviceType=te(void 0),this.exampleCode=te(null),this.exampleIsHandWritten=te(!1),this.notes=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.deviceTypeName.set(e.get(`deviceTypeName`)??``),this.deviceType.set(this.matterService.getDeviceTypeByName(this.deviceTypeName())),this.deviceType()&&(this.getExample(),this.getNotes()),this.titleService.setTitle(`Homebridge API - ${this.deviceTypeName()}`)})}getExample(){this.exampleCode.set(null),this.exampleIsHandWritten.set(!1),this.httpClient.get(`/docs/matter-device-type/examples/${this.deviceTypeName()}.js`,{responseType:`text`}).subscribe({next:e=>{this.exampleCode.set(e),this.exampleIsHandWritten.set(!0)},error:()=>this.generateExample()})}getNotes(){this.notes.set(null),this.httpClient.get(`/docs/matter-device-type/${this.deviceTypeName()}.md`,{responseType:`text`}).subscribe({next:e=>this.notes.set(e),error:()=>this.notes.set(null)})}generateExample(){let e=this.deviceType();if(!e)return;let l=e.clusters,s=l.map(p=>`      ${p.id}: { ${p.exampleAttribute}: undefined }, // set a starting value`).join(`
`),m=l.filter(p=>p.commands.length).map(p=>{let P=p.commands.slice(0,2).map(b=>`        ${b}: async () => {
          // tell your device to ${b}
        },`).join(`
`);return`      ${p.id}: {
${P}
      },`}).join(`
`),T=l[0];this.exampleCode.set(`// Example ${e.name} Matter plugin

module.exports = (api) => {
  api.registerPlatform('Example${e.name}Platform', Example${e.name}Platform);
};

class Example${e.name}Platform {

  constructor(log, config, api) {
    this.log = log;
    this.api = api;

    api.on('didFinishLaunching', async () => {
      if (!api.isMatterEnabled()) {
        log.info('Matter is not enabled on this bridge');
        return;
      }

      const uuid = api.matter.uuid.generate('example-${e.name.toLowerCase()}');

      await api.matter.registerPlatformAccessories('homebridge-example', 'Example${e.name}Platform', [{
        UUID: uuid,
        displayName: 'Example ${e.name}',
        deviceType: api.matter.deviceTypes.${e.name},
        serialNumber: 'example-${e.name.toLowerCase()}',
        manufacturer: 'Example Co',
        model: '${e.name}',

        // the state a controller sees when the accessory first appears
        clusters: {
${s}
        },
${m?`
        // called when a controller sends a command
        handlers: {
${m}
        },
`:``}      }]);

      this.uuid = uuid;
    });
  }
${T?`
  /**
   * Call this when the device changes outside of Matter - from its own app,
   * a physical button, or a webhook
   */
  async syncFromDevice(value) {
    await this.api.matter.updateAccessoryState(
      this.uuid,
      this.api.matter.clusterNames.${T.name},
      { ${T.exampleAttribute}: value },
    );
  }
`:``}
  /**
   * REQUIRED - called once for every cached Matter accessory at startup
   */
  configureMatterAccessory(accessory) {
    this.log.info('Restoring cached accessory:', accessory.displayName);
  }
}`)}static{this.ɵfac=function(l){return new(l||i)}}static{this.ɵcmp=_d({type:i,selectors:[[`app-matter-device-type`]],decls:1,vars:1,consts:[[1,`docs-article`],[1,`docs-header`],[1,`docs-code-block`],[1,`language-js`,3,`appPrism`],[1,`device-type-notes`],[3,`data`],[`fragment`,`apimatterupdateaccessorystate`,3,`routerLink`],[1,`mb-4`],[1,`callout-block`,`callout-block-info`],[1,`content`],[1,`callout-title`],[1,`callout-icon-holder`,`me-1`],[1,`fas`,`fa-circle-info`],[1,`mb-2`],[1,`callout-block`,`callout-block-warning`]],template:function(l,s){if(l&1&&Wb(0,J,16,8,`article`,0),l&2){let m;Zb((m=s.deviceType())?0:-1,m)}},dependencies:[Ri,l,Ac],encapsulation:2})}}return i})();export{oe as MatterDeviceTypeComponent};