import{B as p,D as _S,E as Zb,H as te,I as my,M as ga,N as iS,O as _v,T as Yt,U as vv,_ as Rc,b as Ty,c as Jb,f as My,g as Ra,h as QI,n as h,p as Od,s as FS,t as Cs,u as Kb,v as Rd,w as Xb,x as Wb,y as Td}from"./main-ETRWQA6L.js";import{t as l}from"./chunk-Dd9D5uiq.js";var H=()=>[`/api/matter-state`];function R(i,o){i&1&&(ga(0,`section`,4)(1,`h3`),_S(2,`Notes`),Rd(),Ra(3,`markdown`,5),Rd()),i&2&&(QI(3),my(`data`,o))}function j(i,o){i&1&&(ga(0,`span`),_S(1,`, `),Rd())}function L(i,o){if(i&1&&(ga(0,`span`)(1,`code`),_S(2),Rd(),Wb(3,j,2,0,`span`),Rd()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;QI(2),Ty(e),QI(),Zb(l!==s-1?3:-1)}}function B(i,o){i&1&&(ga(0,`span`),_S(1,`, `),Rd())}function W(i,o){if(i&1&&(ga(0,`span`)(1,`code`),_S(2),Rd(),Wb(3,B,2,0,`span`),Rd()),i&2){let e=o.$implicit,l=o.$index,s=o.$count;QI(2),Ty(e),QI(),Zb(l!==s-1?3:-1)}}function U(i,o){if(i&1&&(ga(0,`p`,13)(1,`strong`),_S(2,`Commands:`),Rd(),_S(3,`\xA0 `),Xb(4,W,4,2,`span`,null,Kb),Rd()),i&2){let e=iS().$implicit;QI(4),Jb(e.commands)}}function q(i,o){i&1&&(ga(0,`p`,13)(1,`em`),_S(2,`This cluster takes no commands — it only reports state.`),Rd()())}function G(i,o){if(i&1&&(ga(0,`div`,7)(1,`h4`)(2,`code`),_S(3),Rd()(),ga(4,`p`,13)(5,`strong`),_S(6,`Attributes:`),Rd(),_S(7,`\xA0 `),Xb(8,L,4,2,`span`,null,Kb),Rd(),Wb(10,U,6,0,`p`,13)(11,q,3,0,`p`,13),Rd()),i&2){let e=o.$implicit;QI(3),Od(`api.matter.clusterNames.`,e.name),QI(5),Jb(e.attributes),QI(2),Zb(e.commands.length?10:11)}}function O(i,o){if(i&1&&(ga(0,`section`)(1,`h3`),_S(2,`Clusters`),Rd(),ga(3,`p`),_S(4,` The clusters this device type carries. `),ga(5,`strong`),_S(6,`Attributes`),Rd(),_S(7,` are the values you push with `),ga(8,`a`,6),_S(9,`updateAccessoryState()`),Rd(),_S(10,`, and `),ga(11,`strong`),_S(12,`commands`),Rd(),_S(13,` are what a controller sends you, which you answer with a handler. `),Rd(),Xb(14,G,12,2,`div`,7,Kb),ga(16,`div`,8)(17,`div`,9)(18,`h4`,10)(19,`span`,11),Ra(20,`i`,12),Rd(),_S(21,` Note `),Rd(),_S(22,` Every endpoint also carries the `),ga(23,`code`),_S(24,`Identify`),Rd(),_S(25,`, `),ga(26,`code`),_S(27,`Groups`),Rd(),_S(28,`, `),ga(29,`code`),_S(30,`Descriptor`),Rd(),_S(31,` and `),ga(32,`code`),_S(33,`ScenesManagement`),Rd(),_S(34,` clusters. They are handled by Homebridge and are not usually set by a plugin, so they are not listed here. `),Rd()()()),i&2){let e=iS();QI(8),my(`routerLink`,FS(1,H)),QI(6),Jb(e.clusters)}}function Q(i,o){if(i&1&&(ga(0,`div`,14)(1,`div`,9)(2,`h4`,10)(3,`span`,11),Ra(4,`i`,12),Rd(),_S(5,` Note `),Rd(),_S(6),Rd()()),i&2){let e=iS(2);QI(6),Od(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.name,`" Homebridge plugin. `)}}function z(i,o){if(i&1&&(ga(0,`section`)(1,`h3`),_S(2,`Example`),Rd(),Wb(3,Q,7,1,`div`,14),ga(4,`div`,2),Ra(5,`pre`,3),Rd()()),i&2){let e=iS(2);QI(3),Zb(e.exampleIsHandWritten()?-1:3),QI(2),my(`appPrism`,o)}}function J(i,o){if(i&1&&(ga(0,`article`,0)(1,`header`,1)(2,`h1`),_S(3),Rd(),ga(4,`p`),_S(5),Rd()(),ga(6,`section`)(7,`h3`),_S(8,`Usage`),Rd(),ga(9,`p`),_S(10,`Pass this device type when registering the accessory:`),Rd(),ga(11,`div`,2),Ra(12,`pre`,3),Rd()(),Wb(13,R,4,1,`section`,4),Wb(14,O,35,2,`section`),Wb(15,z,6,2,`section`),Rd()),i&2){let e,l,s=o,m=iS();QI(3),Od(` `,s.name,` `),QI(2),My(` Matter device type: `,s.matterName,` (`,s.deviceTypeHex,`) · revision `,s.deviceRevision,` `),QI(7),my(`appPrism`,`deviceType: api.matter.deviceTypes.${s.name},`),QI(),Zb((e=m.notes())?13:-1,e),QI(),Zb(s.clusters.length?14:-1),QI(),Zb((l=m.exampleCode())?15:-1,l)}}var oe=(()=>{class i{constructor(){this.currentRoute=p(Yt),this.matterService=p(h),this.titleService=p(_v),this.httpClient=p(vv),this.deviceTypeName=te(``),this.deviceType=te(void 0),this.exampleCode=te(null),this.exampleIsHandWritten=te(!1),this.notes=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.deviceTypeName.set(e.get(`deviceTypeName`)??``),this.deviceType.set(this.matterService.getDeviceTypeByName(this.deviceTypeName())),this.deviceType()&&(this.getExample(),this.getNotes()),this.titleService.setTitle(`Homebridge API - ${this.deviceTypeName()}`)})}getExample(){this.exampleCode.set(null),this.exampleIsHandWritten.set(!1),this.httpClient.get(`/docs/matter-device-type/examples/${this.deviceTypeName()}.js`,{responseType:`text`}).subscribe({next:e=>{this.exampleCode.set(e),this.exampleIsHandWritten.set(!0)},error:()=>this.generateExample()})}getNotes(){this.notes.set(null),this.httpClient.get(`/docs/matter-device-type/${this.deviceTypeName()}.md`,{responseType:`text`}).subscribe({next:e=>this.notes.set(e),error:()=>this.notes.set(null)})}generateExample(){let e=this.deviceType();if(!e)return;let l=e.clusters,s=l.map(p=>`      ${p.id}: { ${p.exampleAttribute}: undefined }, // set a starting value`).join(`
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
}`)}static{this.ɵfac=function(l){return new(l||i)}}static{this.ɵcmp=Td({type:i,selectors:[[`app-matter-device-type`]],decls:1,vars:1,consts:[[1,`docs-article`],[1,`docs-header`],[1,`docs-code-block`],[1,`language-js`,3,`appPrism`],[1,`device-type-notes`],[3,`data`],[`fragment`,`apimatterupdateaccessorystate`,3,`routerLink`],[1,`mb-4`],[1,`callout-block`,`callout-block-info`],[1,`content`],[1,`callout-title`],[1,`callout-icon-holder`,`me-1`],[1,`fas`,`fa-circle-info`],[1,`mb-2`],[1,`callout-block`,`callout-block-warning`]],template:function(l,s){if(l&1&&Wb(0,J,16,8,`article`,0),l&2){let m;Zb((m=s.deviceType())?0:-1,m)}},dependencies:[Cs,l,Rc],encapsulation:2})}}return i})();export{oe as MatterDeviceTypeComponent};