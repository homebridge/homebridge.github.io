import{A as nS,C as iS,D as kv,F as rC,L as sS,M as oS,P as p,R as te,S as fS,V as va,W as yy,_ as Zt,c as Nd,d as Od,f as Oy,h as Sv,i as BS,l as Oa,m as QS,n as h,p as Py,s as Ld,t as Cs,u as Oc,x as eS}from"./main-YNMEPW6J.js";import{t as l}from"./chunk-B29mcThh.js";var H=()=>[`/api/matter-state`];function R(i,o){i&1&&(va(0,`section`,4)(1,`h3`),BS(2,`Notes`),Od(),Oa(3,`markdown`,5),Od()),i&2&&(rC(3),yy(`data`,o))}function j(i,o){i&1&&(va(0,`span`),BS(1,`, `),Od())}function L(i,o){if(i&1&&(va(0,`span`)(1,`code`),BS(2),Od(),eS(3,j,2,0,`span`),Od()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;rC(2),Oy(e),rC(),nS(l!==s-1?3:-1)}}function B(i,o){i&1&&(va(0,`span`),BS(1,`, `),Od())}function W(i,o){if(i&1&&(va(0,`span`)(1,`code`),BS(2),Od(),eS(3,B,2,0,`span`),Od()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;rC(2),Oy(e),rC(),nS(l!==s-1?3:-1)}}function U(i,o){if(i&1&&(va(0,`p`,13)(1,`strong`),BS(2,`Commands:`),Od(),BS(3,`\xA0 `),iS(4,W,4,2,`span`,null,oS),Od()),i&2){let e=fS().$implicit;rC(4),sS(e.commands)}}function q(i,o){i&1&&(va(0,`p`,13)(1,`em`),BS(2,`This cluster takes no commands — it only reports state.`),Od()())}function G(i,o){if(i&1&&(va(0,`div`,7)(1,`h4`)(2,`code`),BS(3),Od()(),va(4,`p`,13)(5,`strong`),BS(6,`Attributes:`),Od(),BS(7,`\xA0 `),iS(8,L,4,2,`span`,null,oS),Od(),eS(10,U,6,0,`p`,13)(11,q,3,0,`p`,13),Od()),i&2){let e=o.$implicit;rC(3),Ld(`api.matter.clusterNames.`,e.name),rC(5),sS(e.attributes),rC(2),nS(e.commands.length?10:11)}}function O(i,o){if(i&1&&(va(0,`section`)(1,`h3`),BS(2,`Clusters`),Od(),va(3,`p`),BS(4,` The clusters this device type carries. `),va(5,`strong`),BS(6,`Attributes`),Od(),BS(7,` are the values you push with `),va(8,`a`,6),BS(9,`updateAccessoryState()`),Od(),BS(10,`, and `),va(11,`strong`),BS(12,`commands`),Od(),BS(13,` are what a controller sends you, which you answer with a handler. `),Od(),iS(14,G,12,2,`div`,7,oS),va(16,`div`,8)(17,`div`,9)(18,`h4`,10)(19,`span`,11),Oa(20,`i`,12),Od(),BS(21,` Note `),Od(),BS(22,` Every endpoint also carries the `),va(23,`code`),BS(24,`Identify`),Od(),BS(25,`, `),va(26,`code`),BS(27,`Groups`),Od(),BS(28,`, `),va(29,`code`),BS(30,`Descriptor`),Od(),BS(31,` and `),va(32,`code`),BS(33,`ScenesManagement`),Od(),BS(34,` clusters. They are handled by Homebridge and are not usually set by a plugin, so they are not listed here. `),Od()()()),i&2){let e=fS();rC(8),yy(`routerLink`,QS(1,H)),rC(6),sS(e.clusters)}}function Q(i,o){if(i&1&&(va(0,`div`,14)(1,`div`,9)(2,`h4`,10)(3,`span`,11),Oa(4,`i`,12),Od(),BS(5,` Note `),Od(),BS(6),Od()()),i&2){let e=fS(2);rC(6),Ld(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.name,`" Homebridge plugin. `)}}function z(i,o){if(i&1&&(va(0,`section`)(1,`h3`),BS(2,`Example`),Od(),eS(3,Q,7,1,`div`,14),va(4,`div`,2),Oa(5,`pre`,3),Od()()),i&2){let e=fS(2);rC(3),nS(e.exampleIsHandWritten()?-1:3),rC(2),yy(`appPrism`,o)}}function J(i,o){if(i&1&&(va(0,`article`,0)(1,`header`,1)(2,`h1`),BS(3),Od(),va(4,`p`),BS(5),Od()(),va(6,`section`)(7,`h3`),BS(8,`Usage`),Od(),va(9,`p`),BS(10,`Pass this device type when registering the accessory:`),Od(),va(11,`div`,2),Oa(12,`pre`,3),Od()(),eS(13,R,4,1,`section`,4),eS(14,O,35,2,`section`),eS(15,z,6,2,`section`),Od()),i&2){let e,l,s=o,m=fS();rC(3),Ld(` `,s.name,` `),rC(2),Py(` Matter device type: `,s.matterName,` (`,s.deviceTypeHex,`) · revision `,s.deviceRevision,` `),rC(7),yy(`appPrism`,`deviceType: api.matter.deviceTypes.${s.name},`),rC(),nS((e=m.notes())?13:-1,e),rC(),nS(s.clusters.length?14:-1),rC(),nS((l=m.exampleCode())?15:-1,l)}}var oe=(()=>{class i{constructor(){this.currentRoute=p(Zt),this.matterService=p(h),this.titleService=p(kv),this.httpClient=p(Sv),this.deviceTypeName=te(``),this.deviceType=te(void 0),this.exampleCode=te(null),this.exampleIsHandWritten=te(!1),this.notes=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.deviceTypeName.set(e.get(`deviceTypeName`)??``),this.deviceType.set(this.matterService.getDeviceTypeByName(this.deviceTypeName())),this.deviceType()&&(this.getExample(),this.getNotes()),this.titleService.setTitle(`Homebridge API - ${this.deviceTypeName()}`)})}getExample(){this.exampleCode.set(null),this.exampleIsHandWritten.set(!1),this.httpClient.get(`/docs/matter-device-type/examples/${this.deviceTypeName()}.js`,{responseType:`text`}).subscribe({next:e=>{this.exampleCode.set(e),this.exampleIsHandWritten.set(!0)},error:()=>this.generateExample()})}getNotes(){this.notes.set(null),this.httpClient.get(`/docs/matter-device-type/${this.deviceTypeName()}.md`,{responseType:`text`}).subscribe({next:e=>this.notes.set(e),error:()=>this.notes.set(null)})}generateExample(){let e=this.deviceType();if(!e)return;let l=e.clusters,s=l.map(p=>`      ${p.id}: { ${p.exampleAttribute}: undefined }, // set a starting value`).join(`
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
}`)}static{this.ɵfac=function(l){return new(l||i)}}static{this.ɵcmp=Nd({type:i,selectors:[[`app-matter-device-type`]],decls:1,vars:1,consts:[[1,`docs-article`],[1,`docs-header`],[1,`docs-code-block`],[1,`language-js`,3,`appPrism`],[1,`device-type-notes`],[3,`data`],[`fragment`,`apimatterupdateaccessorystate`,3,`routerLink`],[1,`mb-4`],[1,`callout-block`,`callout-block-info`],[1,`content`],[1,`callout-title`],[1,`callout-icon-holder`,`me-1`],[1,`fas`,`fa-circle-info`],[1,`mb-2`],[1,`callout-block`,`callout-block-warning`]],template:function(l,s){if(l&1&&eS(0,J,16,8,`article`,0),l&2){let m;nS((m=s.deviceType())?0:-1,m)}},dependencies:[Cs,l,Oc],encapsulation:2})}}return i})();export{oe as MatterDeviceTypeComponent};