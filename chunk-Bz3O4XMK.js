import{A as qb,B as wv,C as ga,E as kd,F as te,H as xS,L as tm,M as qt,S as fv,T as h,V as wy,W as zb,b as dy,f as Jb,g as Wb,h as Ra,i as $I,l as Gb,p as Nc,r as m,s as Ad,t as Xr,u as Hb,v as _d,z as wS}from"./main-VYWBW2VZ.js";import{t as l}from"./chunk-Daw77iJu.js";var D=i=>[`/characteristic`,i];function I(i,c){if(i&1&&(ga(0,`li`)(1,`a`,2),wS(2),Ad()()),i&2){let e=c.$implicit;$I(),dy(`routerLink`,xS(2,D,e.name)),$I(),wy(e.displayName)}}function H(i,c){if(i&1&&(ga(0,`li`)(1,`a`,2),wS(2),Ad()()),i&2){let e=c.$implicit;$I(),dy(`routerLink`,xS(2,D,e.name)),$I(),wy(e.displayName)}}function G(i,c){if(i&1&&(ga(0,`section`)(1,`h3`),wS(2,`Optional Characteristics`),Ad(),ga(3,`ul`),qb(4,H,3,4,`li`,null,Gb),Ad()()),i&2){let e=Jb(2);$I(4),Wb(e.optionalCharacteristics())}}function U(i,c){if(i&1&&(ga(0,`section`),Ra(1,`markdown`,3),ga(2,`div`,4)(3,`a`,5),wS(4,`Edit on GitHub`),Ad()()()),i&2){let e=Jb(2);$I(),dy(`data`,e.markdown()),$I(2),dy(`href`,`https://github.com/homebridge/homebridge.github.io/tree/source/src/docs/service/${e.serviceName()}.md`,tm)}}function B(i,c){if(i&1&&(ga(0,`section`)(1,`h3`),wS(2,`Example`),Ad(),ga(3,`div`,6)(4,`div`,7)(5,`h4`,8)(6,`span`,9),Ra(7,`i`,10),Ad(),wS(8,` Note `),Ad(),wS(9),Ad()(),ga(10,`div`,11),Ra(11,`pre`,12),Ad()()),i&2){let e=Jb();$I(9),kd(` The example below is automatically generated and may not be a complete example of what is required to create a working "`,e.displayName,`" Homebridge plugin. `),$I(2),dy(`appPrism`,c)}}function R(i,c){if(i&1&&(ga(0,`article`,0)(1,`header`,1)(2,`h1`),wS(3),Ad(),ga(4,`p`),wS(5),Ad()(),ga(6,`section`)(7,`h3`),wS(8,`Required Characteristics`),Ad(),ga(9,`ul`),qb(10,I,3,4,`li`,null,Gb),Ad()(),Hb(12,G,6,0,`section`),Hb(13,U,5,2,`section`),Hb(14,B,12,2,`section`),Ad()),i&2){let e,t=c,s=Jb();$I(3),kd(` `,t.displayName,` `),$I(2),kd(`UUID: `,t.UUID),$I(5),Wb(s.requiredCharacteristics()),$I(2),zb(s.optionalCharacteristics().length?12:-1),$I(),zb(s.markdown()?13:-1),$I(),zb((e=s.exampleCode())?14:-1,e)}}var Q=(()=>{class i{constructor(){this.currentRoute=h(qt),this.hapService=h(m),this.titleService=h(wv),this.httpClient=h(fv),this.serviceName=te(``),this.service=te(void 0),this.requiredCharacteristics=te([]),this.optionalCharacteristics=te([]),this.exampleCode=te(null),this.markdown=te(null)}ngOnInit(){this.currentRoute.paramMap.subscribe(e=>{this.serviceName.set(e.get(`serviceName`)??``);let t=this.hapService.getServiceByName(this.serviceName());this.service.set(t),t&&(this.requiredCharacteristics.set(t.requiredCharacteristics.map(s=>this.hapService.getCharacteristicsByUUID(s))),this.optionalCharacteristics.set(t.optionalCharacteristics.map(s=>this.hapService.getCharacteristicsByUUID(s))),this.getMarkdown(),this.titleService.setTitle(`Homebridge API - ${this.serviceName()}`))})}getMarkdown(){this.markdown.set(null),this.exampleCode.set(null),this.httpClient.get(`/docs/service/${this.serviceName()}.md`,{responseType:`text`}).subscribe(e=>{this.markdown.set(e)},()=>{this.generateExample()})}generateExample(){let e=this.service();e&&this.exampleCode.set(`// Example ${e.displayName} Plugin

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
`:``}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=_d({type:i,selectors:[[`app-service`]],decls:1,vars:1,consts:[[1,`docs-article`],[1,`docs-header`],[3,`routerLink`],[3,`data`],[1,`w-100`,`mt-5`,`text-center`],[3,`href`],[1,`callout-block`,`callout-block-warning`],[1,`content`],[1,`callout-title`],[1,`callout-icon-holder`,`me-1`],[1,`fas`,`fa-circle-info`],[1,`docs-code-block`],[1,`language-js`,3,`appPrism`]],template:function(t,s){if(t&1&&Hb(0,R,15,5,`article`,0),t&2){let $;zb(($=s.service())?0:-1,$)}},dependencies:[Nc,Xr,l],encapsulation:2})}}return i})();export{Q as ServiceComponent};