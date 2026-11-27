import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,v as _,y as v}from"./index-BxnGpQhF.js";var y={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},b={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},x=v(_()),S=x.forwardRef(({scale:t=10,frames:n=1/0,opacity:r=1,width:s=1,height:u=1,blur:d=1,near:p=0,far:h=10,resolution:_=512,smooth:v=!0,color:S=`#000000`,depthWrite:C=!1,renderOrder:w,...T},E)=>{let D=x.useRef(null),O=g(e=>e.scene),k=g(e=>e.gl),A=x.useRef(null);s*=Array.isArray(t)?t[0]:t||1,u*=Array.isArray(t)?t[1]:t||1;let[j,M,N,P,F,I,L]=x.useMemo(()=>{let t=new e(_,_),n=new e(_,_);n.texture.generateMipmaps=t.texture.generateMipmaps=!1;let r=new o(s,u).rotateX(Math.PI/2),c=new f(r),d=new l;d.depthTest=d.depthWrite=!1,d.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new i(S)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let p=new a(y),m=new a(b);return m.depthTest=p.depthTest=!1,[t,r,d,c,p,m,n]},[_,s,u,t,S]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e*1/256,k.setRenderTarget(L),k.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e*1/256,k.setRenderTarget(j),k.render(P,A.current),P.visible=!1},z=0,B,V;return c(()=>{A.current&&(n===1/0||z<n)&&(z++,B=O.background,V=O.overrideMaterial,D.current.visible=!1,O.background=null,O.overrideMaterial=N,k.setRenderTarget(j),k.render(O,A.current),R(d),v&&R(d*.4),k.setRenderTarget(null),D.current.visible=!0,O.overrideMaterial=V,O.background=B)}),x.useImperativeHandle(E,()=>D.current,[]),x.createElement(`group`,m({"rotation-x":Math.PI/2},T,{ref:D}),x.createElement(`mesh`,{renderOrder:w,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},x.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:r,depthWrite:C})),x.createElement(`orthographicCamera`,{ref:A,args:[-s/2,s/2,u/2,-u/2,p,h]}))}),C=r();function w({children:e}){let t=(0,x.useRef)();return c((e,n)=>{t.current&&(t.current.rotation.y+=n*.5)}),(0,C.jsx)(`group`,{ref:t,children:e})}function T({pk:e}){let t=(0,x.useMemo)(()=>h(e),[e]),n=(0,x.useMemo)(()=>new u(.34,.34,.34,4,.06),[]);return(0,C.jsxs)(`group`,{position:[.5,.17,.3],scale:.8,children:[(0,C.jsx)(`mesh`,{geometry:n,material:t,castShadow:!0,rotation:[0,.5,0]}),(0,C.jsx)(`mesh`,{geometry:n,material:t,castShadow:!0,position:[.12,0,-.42],rotation:[Math.PI/2,.9,0]})]})}function E({nhanVat:e,skin:r,thuCung:i,xucXac:a,mauGhe:o=`#e0443a`}){return(0,C.jsxs)(n,{className:`xem-quan`,shadows:!0,dpr:[1,2],camera:{position:[0,1.9,5.2],fov:24},gl:{antialias:!0,toneMapping:4,toneMappingExposure:1.1,alpha:!0},onCreated:({camera:e})=>e.lookAt(0,.62,0),children:[(0,C.jsx)(`hemisphereLight`,{args:[`#fff1dc`,`#2a0e08`,.5]}),(0,C.jsx)(`directionalLight`,{position:[3,5,4],intensity:2.2,castShadow:!0,"shadow-mapSize":[1024,1024]}),(0,C.jsx)(`directionalLight`,{position:[-4,2,-2],intensity:.8,color:`#ffb070`}),(0,C.jsx)(x.Suspense,{fallback:null,children:(0,C.jsx)(d,{files:`./hdri/brown_photostudio_02_1k.hdr`,environmentIntensity:.6})}),(0,C.jsxs)(`mesh`,{"position-y":-.06,receiveShadow:!0,children:[(0,C.jsx)(`cylinderGeometry`,{args:[.82,.88,.12,64]}),(0,C.jsx)(`meshPhysicalMaterial`,{color:`#2a0907`,roughness:.25,clearcoat:1})]}),(0,C.jsxs)(`mesh`,{"position-y":.002,"rotation-x":Math.PI/2,children:[(0,C.jsx)(`torusGeometry`,{args:[.82,.016,8,96]}),(0,C.jsx)(`meshStandardMaterial`,{color:`#d9a94a`,metalness:1,roughness:.25})]}),(0,C.jsxs)(w,{children:[(0,C.jsx)(`group`,{scale:1.9,children:(0,C.jsx)(p,{nhanVat:e,skin:r,mauGhe:o})}),i&&i!==`tc-khong`&&(0,C.jsx)(`group`,{position:[-.5,0,.3],scale:2,"rotation-y":.6,children:(0,C.jsx)(s,{id:i})}),a&&(0,C.jsx)(T,{pk:t[a]})]}),(0,C.jsx)(S,{position:[0,.001,0],opacity:.55,scale:2.2,blur:2,far:1.5})]})}export{E as default};