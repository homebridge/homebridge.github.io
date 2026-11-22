import{A as qb,B as wv,C as ga,E as kd,F as te,M as qt,S as fv,T as h,V as wy,W as zb,a as AS,b as dy,c as Cy,f as Jb,g as Wb,h as Ra,i as $I,l as Gb,n as h$1,p as Nc,s as Ad,t as Xr,u as Hb,v as _d,z as wS}from"./main-VYWBW2VZ.js";import{t as l}from"./chunk-Daw77iJu.js";var H=()=>[`/api/matter-state`];function R(i,o){i&1&&(ga(0,`section`,4)(1,`h3`),wS(2,`Notes`),Ad(),Ra(3,`markdown`,5),Ad()),i&2&&($I(3),dy(`data`,o))}function j(i,o){i&1&&(ga(0,`span`),wS(1,`, `),Ad())}function L(i,o){if(i&1&&(ga(0,`span`)(1,`code`),wS(2),Ad(),Hb(3,j,2,0,`span`),Ad()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;$I(2),wy(e),$I(),zb(l!==s-1?3:-1)}}function B(i,o){i&1&&(ga(0,`span`),wS(1,`, `),Ad())}function W(i,o){if(i&1&&(ga(0,`span`)(1,`code`),wS(2),Ad(),Hb(3,B,2,0,`span`),Ad()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;$I(2),wy(e),$I(),zb(l!==s-1?3:-1)}}function U(i,o){if(i&1&&(ga(0,`p`,13)(1,`strong`),wS(2,`Commands:`),Ad(),wS(3,`\xA0 `),qb(4,W,4,2,`span`,null,Gb),Ad()),i&2){let e=Jb().$implicit;$I(4),Wb(e.commands)}}function q(i,o){i&1&&(ga(0,`p`,13)(1,`em`),wS(2,`This cluster takes no commands — it only reports state.`),Ad()())}function G(i,o){if(i&1&&(ga(0,`div`,7)(1,`h4`)(2,`code`),wS(3),Ad()(),ga(4,`p`,13)(5,`strong`),wS(6,`Attributes:`),Ad(),wS(7,`\xA0 `),qb(8,L,4,2,`span`,null,Gb),Ad(),Hb(10,U,6,0,`p`,13)(11,q,3,0,`p`,13),Ad()),i&2){let e=o.$implicit;$I(3),kd(`api.matter.clusterNames.`,e.name),$I(5),Wb(e.attributes),$I(2),zb(e.commands.length?10:11)}}function O(i,o){if(i&1&&(ga(0,`section`)(1,`h3`),wS(2,`Clusters`),Ad(),ga(3,`p`),wS(4,` The clusters this device type carries. `),ga(5,`strong`),wS(6,`Attributes`),Ad(),wS(7,` are the values you push with `),ga(8,`a`,6),wS(9,`updateAccessoryState()`),Ad(),wS(10,`, and `),ga(11,`strong`),wS(12,`commands`),Ad(),wS(13,` are what a controller sends you, which you answer with a handler. `),Ad(),qb(14,G,12,2,`div`,7,Gb),ga(16,`div`,8)(17,`div`,9)(18,`h4`,10)(19,`span`,11),Ra(20,`i`,12),Ad(),wS(21,` Note `),Ad(),wS(22,` Every endpoint also carries the `),ga(23,`code`),wS(24,`Identify`),Ad(),wS(25,`, `),ga(26,`code`),wS(27,`Groups`),Ad(),wS(28,`, `),ga(29,`code`),wS(30,`Descriptor`),Ad(),wS(31,` and `),ga(32,`code`),wS(33,`ScenesManagement`),Ad(),wS(34,` clusters. They are handled by Homebridge and are not usually set by a plugin, so they are not listed here. `),Ad()()()),i&2){let e=Jb();$I(8),dy(`routerLink`,AS(1,H)),$I(6),Wb(e.clusters)}}function Q(i,o){if(i&1&&(ga(0,`div`,14)(1,`div`,9)(2,`h4`,10)(3,`span`,11),Ra(4,`i`,12),Ad(),wS(5,` Note `),Ad(),wS(6),Ad()()),i&2){let e=Jb(2);$I(6),kd(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.name,`" Homebridge plugin. `)}}function z(i,o){if(i&1&&(ga(0,`section`)(1,`h3`),wS(2,`Example`),Ad(),Hb(3,Q,7,1,`div`,14),ga(4,`div`,2),Ra(5,`pre`,3),Ad()()),i&2){let e=Jb(2);$I(3),zb(e.exampleIsHandWritten()?-1:3),$I(2),dy(`appPrism`,o)}}function J(i,o){if(i&1&&(ga(0,`article`,0)(1,`header`,1)(2,`h1`),wS(3),Ad(),ga(4,`p`),wS(5),Ad()(),ga(6,`section`)(7,`h3`),wS(8,`Usage`),Ad(),ga(9,`p`),wS(10,`Pass this device type when registering the accessory:`),Ad(),ga(11,`div`,2),Ra(12,`pre`,3),Ad()(),Hb(13,R,4,1,`section`,4),Hb(14,O,35,2,`section`),Hb(15,z,6,2,`section`),Ad()),i&2){let e,l,s=o,m=Jb();$I(3),kd(` `,s.name,` `),$I(2),Cy(` Matter device type: `,s.matterName,` (`,s.deviceTypeHex,`) · revision `,s.deviceRevision,` `),$I(7),dy(`appPrism`,`deviceType: api.matter.deviceTypes.${s.name},`),$I(),zb((e=m.notes())?13:-1,e),$I(),zb(s.clusters.length?14:-1),$I(),zb((l=m.exampleCode())?15:-1,l)}}var oe=(()=>{class i{constructor(){this.currentRoute=h(qt),this.matterService=h(h$1),this.titleService=h(wv),this.httpClient=h(fv),this.deviceTypeName=te(``),this.deviceType=te(void 0),this.exampleCode=te(null),this.exampleIsHandWritten=te(!1),this.notes=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.deviceTypeName.set(e.get(`deviceTypeName`)??``),this.deviceType.set(this.matterService.getDeviceTypeByName(this.deviceTypeName())),this.deviceType()&&(this.getExample(),this.getNotes()),this.titleService.setTitle(`Homebridge API - ${this.deviceTypeName()}`)})}getExample(){this.exampleCode.set(null),this.exampleIsHandWritten.set(!1),this.httpClient.get(`/docs/matter-device-type/examples/${this.deviceTypeName()}.js`,{responseType:`text`}).subscribe({next:e=>{this.exampleCode.set(e),this.exampleIsHandWritten.set(!0)},error:()=>this.generateExample()})}getNotes(){this.notes.set(null),this.httpClient.get(`/docs/matter-device-type/${this.deviceTypeName()}.md`,{responseType:`text`}).subscribe({next:e=>this.notes.set(e),error:()=>this.notes.set(null)})}generateExample(){let e=this.deviceType();if(!e)return;let l=e.clusters,s=l.map(p=>`      ${p.id}: { ${p.exampleAttribute}: undefined }, // set a starting value`).join(`
`),m=l.filter(p=>p.commands.length).map(p=>{let P=p.commands.slice(0,2).map(b=>`        ${b}: async () => {
          // tell your device to ${b}
        },`).join(`
`);return`      ${p.id}: {
${P}
      },`}).join(`
`),T=l[0];this.exampleCode.set(`// Example ${e.name} Matter plugin

module.exports = (api) => {
  api.registerPlatform('Example${e.name}Plugin', Example${e.name}Platform);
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
}`)}static{this.ɵfac=function(l){return new(l||i)}}static{this.ɵcmp=_d({type:i,selectors:[[`app-matter-device-type`]],decls:1,vars:1,consts:[[1,`docs-article`],[1,`docs-header`],[1,`docs-code-block`],[1,`language-js`,3,`appPrism`],[1,`device-type-notes`],[3,`data`],[`fragment`,`apimatterupdateaccessorystate`,3,`routerLink`],[1,`mb-4`],[1,`callout-block`,`callout-block-info`],[1,`content`],[1,`callout-title`],[1,`callout-icon-holder`,`me-1`],[1,`fas`,`fa-circle-info`],[1,`mb-2`],[1,`callout-block`,`callout-block-warning`]],template:function(l,s){if(l&1&&Hb(0,J,16,8,`article`,0),l&2){let m;zb((m=s.deviceType())?0:-1,m)}},dependencies:[Xr,l,Nc],encapsulation:2})}}return i})();export{oe as MatterDeviceTypeComponent};