import{E as cS,F as ma,H as tS,I as nS,L as p,M as gy,O as eC,U as te,_ as Rc,a as Av,c as Iv,d as Od,f as Oy,g as Qb,i as Aa,k as eS,m as Py,n as h,s as Gt,t as Cs,u as LS,v as Rd,x as Xb,y as Td,z as qS}from"./main-K4PA7NYL.js";import{t as h$1}from"./chunk-Diovr34n.js";var H=()=>[`/api/matter-state`];function R(t,o){t&1&&(ma(0,`section`)(1,`h2`),LS(2,`Notes`),Rd(),Aa(3,`markdown`,3),Rd()),t&2&&(eC(3),gy(`data`,o))}function j(t,o){t&1&&(ma(0,`span`),LS(1,`, `),Rd())}function L(t,o){if(t&1&&(ma(0,`span`)(1,`code`),LS(2),Rd(),Qb(3,j,2,0,`span`),Rd()),t&2){let e=o.$implicit,l=o.$index,s=o.$count;eC(2),Oy(e),eC(),Xb(l!==s-1?3:-1)}}function B(t,o){t&1&&(ma(0,`span`),LS(1,`, `),Rd())}function W(t,o){if(t&1&&(ma(0,`span`)(1,`code`),LS(2),Rd(),Qb(3,B,2,0,`span`),Rd()),t&2){let e=o.$implicit,l=o.$index,s=o.$count;eC(2),Oy(e),eC(),Xb(l!==s-1?3:-1)}}function U(t,o){if(t&1&&(ma(0,`p`)(1,`strong`),LS(2,`Commands:`),Rd(),LS(3,`\xA0 `),tS(4,W,4,2,`span`,null,eS),Rd()),t&2){let e=cS().$implicit;eC(4),nS(e.commands)}}function q(t,o){t&1&&(ma(0,`p`)(1,`em`),LS(2,`This cluster takes no commands — it only reports state.`),Rd()())}function G(t,o){if(t&1&&(ma(0,`div`)(1,`h3`)(2,`code`),LS(3),Rd()(),ma(4,`p`)(5,`strong`),LS(6,`Attributes:`),Rd(),LS(7,`\xA0 `),tS(8,L,4,2,`span`,null,eS),Rd(),Qb(10,U,6,0,`p`)(11,q,3,0,`p`),Rd()),t&2){let e=o.$implicit;eC(3),Od(`api.matter.clusterNames.`,e.name),eC(5),nS(e.attributes),eC(2),Xb(e.commands.length?10:11)}}function O(t,o){if(t&1&&(ma(0,`section`)(1,`h2`),LS(2,`Clusters`),Rd(),ma(3,`p`),LS(4,` The clusters this device type carries. `),ma(5,`strong`),LS(6,`Attributes`),Rd(),LS(7,` are the values you push with `),ma(8,`a`,4),LS(9,`updateAccessoryState()`),Rd(),LS(10,`, and `),ma(11,`strong`),LS(12,`commands`),Rd(),LS(13,` are what a controller sends you, which you answer with a handler. `),Rd(),tS(14,G,12,2,`div`,null,eS),ma(16,`div`,5)(17,`p`,6),Aa(18,`i`,7),LS(19,` Note`),Rd(),LS(20,` Every endpoint also carries the `),ma(21,`code`),LS(22,`Identify`),Rd(),LS(23,`, `),ma(24,`code`),LS(25,`Groups`),Rd(),LS(26,`, `),ma(27,`code`),LS(28,`Descriptor`),Rd(),LS(29,` and `),ma(30,`code`),LS(31,`ScenesManagement`),Rd(),LS(32,` clusters. They are handled by Homebridge and are not usually set by a plugin, so they are not listed here. `),Rd()()),t&2){let e=cS();eC(8),gy(`routerLink`,qS(1,H)),eC(6),nS(e.clusters)}}function Q(t,o){if(t&1&&(ma(0,`div`,8)(1,`p`,6),Aa(2,`i`,7),LS(3,` Note`),Rd(),LS(4),Rd()),t&2){let e=cS(2);eC(4),Od(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.name,`" Homebridge plugin. `)}}function z(t,o){if(t&1&&(ma(0,`section`)(1,`h2`),LS(2,`Example`),Rd(),Qb(3,Q,5,1,`div`,8),Aa(4,`pre`,2),Rd()),t&2){let e=cS(2);eC(3),Xb(e.exampleIsHandWritten()?-1:3),eC(),gy(`appPrism`,o)}}function J(t,o){if(t&1&&(ma(0,`article`,0)(1,`header`)(2,`h1`),LS(3),Rd(),ma(4,`p`,1),LS(5),Rd()(),ma(6,`section`)(7,`h2`),LS(8,`Usage`),Rd(),ma(9,`p`),LS(10,`Pass this device type when registering the accessory:`),Rd(),Aa(11,`pre`,2),Rd(),Qb(12,R,4,1,`section`),Qb(13,O,33,2,`section`),Qb(14,z,5,2,`section`),Rd()),t&2){let e,l,s=o,m=cS();eC(3),Od(` `,s.name,` `),eC(2),Py(` Matter device type: `,s.matterName,` (`,s.deviceTypeHex,`) · revision `,s.deviceRevision,` `),eC(6),gy(`appPrism`,`deviceType: api.matter.deviceTypes.${s.name},`),eC(),Xb((e=m.notes())?12:-1,e),eC(),Xb(s.clusters.length?13:-1),eC(),Xb((l=m.exampleCode())?14:-1,l)}}var oe=(()=>{class t{constructor(){this.currentRoute=p(Gt),this.matterService=p(h),this.titleService=p(Av),this.httpClient=p(Iv),this.deviceTypeName=te(``),this.deviceType=te(void 0),this.exampleCode=te(null),this.exampleIsHandWritten=te(!1),this.notes=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.deviceTypeName.set(e.get(`deviceTypeName`)??``),this.deviceType.set(this.matterService.getDeviceTypeByName(this.deviceTypeName())),this.deviceType()&&(this.getExample(),this.getNotes()),this.titleService.setTitle(`Homebridge API - ${this.deviceTypeName()}`)})}getExample(){this.exampleCode.set(null),this.exampleIsHandWritten.set(!1),this.httpClient.get(`/docs/matter-device-type/examples/${this.deviceTypeName()}.js`,{responseType:`text`}).subscribe({next:e=>{this.exampleCode.set(e),this.exampleIsHandWritten.set(!0)},error:()=>this.generateExample()})}getNotes(){this.notes.set(null),this.httpClient.get(`/docs/matter-device-type/${this.deviceTypeName()}.md`,{responseType:`text`}).subscribe({next:e=>this.notes.set(e),error:()=>this.notes.set(null)})}generateExample(){let e=this.deviceType();if(!e)return;let l=e.clusters,s=l.map(p=>`      ${p.id}: { ${p.exampleAttribute}: undefined }, // set a starting value`).join(`
`),m=l.filter(p=>p.commands.length).map(p=>{let k=p.commands.slice(0,2).map($=>`        ${$}: async () => {
          // tell your device to ${$}
        },`).join(`
`);return`      ${p.id}: {
${k}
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
}`)}static{this.ɵfac=function(l){return new(l||t)}}static{this.ɵcmp=Td({type:t,selectors:[[`app-matter-device-type`]],decls:1,vars:1,consts:[[1,`page`],[1,`page-lead`],[1,`language-js`,3,`appPrism`],[3,`data`],[`fragment`,`apimatterupdateaccessorystate`,3,`routerLink`],[1,`note`,`note-info`],[1,`note-title`],[1,`fas`,`fa-circle-info`],[1,`note`,`note-warning`]],template:function(l,s){if(l&1&&Qb(0,J,15,8,`article`,0),l&2){let m;Xb((m=s.deviceType())?0:-1,m)}},dependencies:[Cs,h$1,Rc],encapsulation:2})}}return t})();export{oe as MatterDeviceTypeComponent};