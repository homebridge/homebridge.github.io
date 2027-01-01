import{A as em,E as cS,F as ma,H as tS,I as nS,L as p,M as gy,O as eC,U as te,_ as Rc,a as Av,b as WS,c as Iv,d as Od,f as Oy,g as Qb,i as Aa,k as eS,r as m,s as Gt,t as Cs,u as LS,v as Rd,x as Xb,y as Td}from"./main-K4PA7NYL.js";import{t as h}from"./chunk-Diovr34n.js";var D=i=>[`/characteristic`,i];function I(i,c){if(i&1&&(ma(0,`li`)(1,`a`,2),LS(2),Rd()()),i&2){let e=c.$implicit;eC(),gy(`routerLink`,WS(2,D,e.name)),eC(),Oy(e.displayName)}}function H(i,c){if(i&1&&(ma(0,`li`)(1,`a`,2),LS(2),Rd()()),i&2){let e=c.$implicit;eC(),gy(`routerLink`,WS(2,D,e.name)),eC(),Oy(e.displayName)}}function G(i,c){if(i&1&&(ma(0,`section`)(1,`h2`),LS(2,`Optional Characteristics`),Rd(),ma(3,`ul`),tS(4,H,3,4,`li`,null,eS),Rd()()),i&2){let e=cS(2);eC(4),nS(e.optionalCharacteristics())}}function U(i,c){if(i&1&&(ma(0,`section`),Aa(1,`markdown`,3),ma(2,`p`,4)(3,`a`,5),Aa(4,`i`,6),LS(5,` Edit on GitHub`),Rd()()()),i&2){let e=cS(2);eC(),gy(`data`,e.markdown()),eC(2),gy(`href`,`https://github.com/homebridge/homebridge.github.io/tree/source/src/docs/service/${e.serviceName()}.md`,em)}}function B(i,c){if(i&1&&(ma(0,`section`)(1,`h2`),LS(2,`Example`),Rd(),ma(3,`div`,7)(4,`p`,8),Aa(5,`i`,9),LS(6,` Note`),Rd(),LS(7),Rd(),Aa(8,`pre`,10),Rd()),i&2){let e=cS();eC(7),Od(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.displayName,`" Homebridge plugin. `),eC(),gy(`appPrism`,c)}}function R(i,c){if(i&1&&(ma(0,`article`,0)(1,`header`)(2,`h1`),LS(3),Rd(),ma(4,`p`,1),LS(5),Rd()(),ma(6,`section`)(7,`h2`),LS(8,`Required Characteristics`),Rd(),ma(9,`ul`),tS(10,I,3,4,`li`,null,eS),Rd()(),Qb(12,G,6,0,`section`),Qb(13,U,6,2,`section`),Qb(14,B,9,2,`section`),Rd()),i&2){let e,t=c,o=cS();eC(3),Od(` `,t.displayName,` `),eC(2),Od(`UUID: `,t.UUID),eC(5),nS(o.requiredCharacteristics()),eC(2),Xb(o.optionalCharacteristics().length?12:-1),eC(),Xb(o.markdown()?13:-1),eC(),Xb((e=o.exampleCode())?14:-1,e)}}var Q=(()=>{class i{constructor(){this.currentRoute=p(Gt),this.hapService=p(m),this.titleService=p(Av),this.httpClient=p(Iv),this.serviceName=te(``),this.service=te(void 0),this.requiredCharacteristics=te([]),this.optionalCharacteristics=te([]),this.exampleCode=te(null),this.markdown=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.serviceName.set(e.get(`serviceName`)??``);let t=this.hapService.getServiceByName(this.serviceName());this.service.set(t),t&&(this.requiredCharacteristics.set(t.requiredCharacteristics.map(o=>this.hapService.getCharacteristicsByUUID(o))),this.optionalCharacteristics.set(t.optionalCharacteristics.map(o=>this.hapService.getCharacteristicsByUUID(o))),this.getMarkdown(),this.titleService.setTitle(`Homebridge API - ${this.serviceName()}`))})}getMarkdown(){this.markdown.set(null),this.exampleCode.set(null),this.httpClient.get(`/docs/service/${this.serviceName()}.md`,{responseType:`text`}).subscribe(e=>{this.markdown.set(e)},()=>{this.generateExample()})}generateExample(){let e=this.service();e&&this.exampleCode.set(`// Example ${e.displayName} Plugin

module.exports = (api) => {
  api.registerAccessory('Example${this.serviceName()}Plugin', Example${this.serviceName()}Accessory);
};

class Example${this.serviceName()}Accessory {

  constructor(log, config, api) {
      this.log = log;
      this.config = config;
      this.api = api;

      this.Service = this.api.hap.Service;
      this.Characteristic = this.api.hap.Characteristic;

      // extract name from config
      this.name = config.name;

      // create a new ${e.displayName} service
      this.service = new this.Service(this.Service.${this.serviceName()});

      // create handlers for required characteristics
${this.generateRequiredBindings(this.requiredCharacteristics())}
  }

${this.generateMethods(this.requiredCharacteristics())}
}`)}generateRequiredBindings(e){return e.filter(t=>t.props.format!==`tlv8`).map(t=>`      this.service.getCharacteristic(this.Characteristic.${t.name})
${this.generateGetHandler(t)}${this.generateSetHandler(t)}`).join(`
`)}generateGetHandler(e){if(e.props.perms.includes(`pr`)){let t=`        .onGet(this.handle${e.name}Get.bind(this))`;return e.props.perms.includes(`pw`)?`${t}
        `:`${t};
`}else return`        `}generateSetHandler(e){return e.props.perms.includes(`pw`)?`.onSet(this.handle${e.name}Set.bind(this));
`:``}generateMethods(e){return e.filter(t=>t.props.format!==`tlv8`).map(t=>`${this.generateGetMethod(t)}${this.generateSetMethod(t)}`).join(`
`)}generateGetMethod(e){return e.props.perms.includes(`pr`)?`  /**
   * Handle requests to get the current value of the "${e.displayName}" characteristic
   */
  handle${e.name}Get() {
    this.log.debug('Triggered GET ${e.name}');

    // set this to a valid value for ${e.name}
    const currentValue = ${e.constValues.length?`this.Characteristic.${e.name}.${e.constValues[0].key}`:e.props?.minValue||`1`};

    return currentValue;
  }

`:``}generateSetMethod(e){return e.props.perms.includes(`pw`)?`  /**
   * Handle requests to set the "${e.displayName}" characteristic
   */
  handle${e.name}Set(value) {
    this.log.debug('Triggered SET ${e.name}:' value);
  }
`:``}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=Td({type:i,selectors:[[`app-service`]],decls:1,vars:1,consts:[[1,`page`],[1,`page-lead`],[3,`routerLink`],[3,`data`],[1,`page-edit`],[3,`href`],[1,`fas`,`fa-pen`],[1,`note`,`note-warning`],[1,`note-title`],[1,`fas`,`fa-circle-info`],[1,`language-js`,3,`appPrism`]],template:function(t,o){if(t&1&&Qb(0,R,15,5,`article`,0),t&2){let $;Xb(($=o.service())?0:-1,$)}},dependencies:[Rc,Cs,h],encapsulation:2})}}return i})();export{Q as ServiceComponent};