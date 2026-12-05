(() => ({default: plugin({preInit({themes}) {
  themes.registerGroup('color-deck', {name:'Color Deck'});
  for (const [id,name,base,panel,accent] of [
    ['blue','Blue','#081727','#152F46','#91DCFF'],
    ['green','Green','#081D1B','#143831','#92E4BF'],
    ['red','Red','#210D18','#3B1B28','#FFABBB'],
    ...[["mono", "Black & White", "#030303", "#151515", "#ececec"], ["lagoon", "Lagoon", "#05171d", "#103039", "#97f6e3"], ["honey", "Honey Gold", "#191306", "#342810", "#ffda83"], ["moss", "Moss", "#10170b", "#24301d", "#d1e8a1"], ["copper", "Copper", "#170f0c", "#30211a", "#ecc0a0"], ["amethyst", "Amethyst", "#110b20", "#241536", "#dbbbff"], ["aurora", "Aurora", "#080f23", "#17223b", "#a1ffce"], ["plasma", "Neon Plasma", "#100921", "#281339", "#ff9cf0"], ["sunset", "Sunset", "#190f21", "#321e3a", "#ffba86"], ["ember", "Ember", "#170b08", "#321711", "#ffb37c"], ["sakura", "Sakura", "#190e19", "#341e30", "#ffc3dc"], ["glacier", "Glacier", "#0c1420", "#1c2c40", "#cff5ff"], ["cobalt", "Cobalt", "#090f24", "#172445", "#a4c5ff"], ["ultraviolet", "Ultraviolet", "#100e25", "#252044", "#c6bcff"]]
  ]) {
    const text=id==='mono'?'#F2F2F2':'#E4EEF0';
    const c={BACKGROUND_BASE_LOWEST:base,BACKGROUND_BASE_LOWER:base,BACKGROUND_BASE_LOW:panel,BACKGROUND_PRIMARY:base,BACKGROUND_SECONDARY:panel,BACKGROUND_TERTIARY:base,BACKGROUND_MOBILE_PRIMARY:base,BACKGROUND_MOBILE_SECONDARY:base,CHANNELTEXTAREA_BACKGROUND:panel,INPUT_BACKGROUND:panel,TEXT_LINK:accent,TEXT_NORMAL:text,TEXT_DEFAULT:text};
    themes.registerTheme('color-deck',id,{name,getColors:()=>({semantic:{dark:c,darker:c,midnight:c}}),background:{path:'assets/'+id+(['blue','green','red'].includes(id)?'.gif':'.jpg'),opacity:1,blur:0,dimming:0.18}});
  }
}})}))()
