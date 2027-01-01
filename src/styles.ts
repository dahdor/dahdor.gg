export const STYLES_CSS = `*,*::before,*::after{box-sizing:border-box}
:root{
  --ink:#0E0E10;
  --surf:#151519;
  --surf-h:#1A1A20;
  --chalk:#F4F2EE;
  --soft:rgba(244,242,238,.72);
  --dim:rgba(244,242,238,.46);
  --line:rgba(244,242,238,.10);
  --crim:#C8102E;
  --crim-h:#DC1636;
  --ease-out:cubic-bezier(.23,1,.32,1);
  --sans:ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
  --mono:ui-monospace,"Cascadia Mono","SFMono-Regular",Consolas,monospace;
}
html,body{
  margin:0;
  padding:0;
  min-height:100%;
  background:var(--ink);
  color:var(--chalk);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
}
body{
  position:relative;
  display:flex;
  flex-direction:column;
  min-height:100dvh;
  isolation:isolate;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:-2;
  pointer-events:none;
  background-image:
    linear-gradient(to right,rgba(244,242,238,.026) 1px,transparent 1px),
    linear-gradient(to bottom,rgba(244,242,238,.026) 1px,transparent 1px);
  background-size:32px 32px;
  mask-image:radial-gradient(ellipse 85% 75% at 50% 20%,#000 15%,transparent 88%);
  -webkit-mask-image:radial-gradient(ellipse 85% 75% at 50% 20%,#000 15%,transparent 88%);
}
body::after{
  content:"";
  position:fixed;
  inset:0;
  z-index:-1;
  pointer-events:none;
  background:radial-gradient(ellipse 60% 48% at 86% -4%,rgba(200,16,46,.12),transparent 72%);
}
.site-nav{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:13px 24px;
  border-bottom:1px solid var(--line);
  background:rgba(14,14,16,.58);
}
.brand-lockup{
  display:inline-flex;
  align-items:center;
  gap:11px;
  text-decoration:none;
  color:var(--chalk);
  -webkit-tap-highlight-color:transparent;
}
.brand-mark{
  width:44px;
  height:20px;
  display:block;
  flex:0 0 auto;
}
.brand-sep{
  width:1px;
  height:15px;
  background:rgba(244,242,238,.22);
  flex:0 0 auto;
}
.brand-wordmark{
  font-size:14px;
  font-weight:700;
  letter-spacing:-.025em;
  color:var(--chalk);
  line-height:1;
}
.nav-right{
  display:inline-flex;
  align-items:center;
  gap:8px;
  flex:0 0 auto;
}
.nav-link{
  color:var(--soft);
  text-decoration:none;
  border-radius:6px;
  display:inline-flex;
  align-items:center;
  gap:4px;
  font-family:var(--mono);
  font-size:12px;
  font-weight:500;
  letter-spacing:-.01em;
  padding:5px 9px;
  white-space:nowrap;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  transition:color 150ms var(--ease-out),background-color 150ms var(--ease-out);
}
.nav-sep{
  width:1px;
  height:16px;
  background:rgba(244,242,238,.18);
  margin:0 2px;
  flex:0 0 auto;
}
.lang-btn{
  appearance:none;
  border:1px solid rgba(244,242,238,.18);
  background:rgba(14,14,16,.32);
  color:var(--chalk);
  font-family:var(--mono);
  font-size:11.5px;
  font-weight:500;
  letter-spacing:.06em;
  padding:6px 10px;
  border-radius:999px;
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  gap:6px;
  line-height:1;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  transition:background-color 150ms var(--ease-out),border-color 150ms var(--ease-out),transform 120ms var(--ease-out);
}
.lang-btn:active{
  transform:scale(.97);
}
.lang-btn:focus-visible,a:focus-visible,button:focus-visible{
  outline:2px solid var(--chalk);
  outline-offset:2px;
}
.globe-icon{
  flex:0 0 auto;
  opacity:.88;
}
.hub-main{
  width:100%;
  max-width:620px;
  margin:auto;
  padding:28px 24px 32px;
}
.hero-title{
  margin:0;
  font-size:clamp(34px,5.2vw,44px);
  font-weight:700;
  letter-spacing:-.04em;
  line-height:1.04;
}
.katana-rule{
  display:block;
  margin:10px 0 0;
  width:76px;
  height:6px;
}
.hero-sub{
  margin:11px 0 0;
  font-size:13.5px;
  line-height:1.45;
  color:var(--soft);
  letter-spacing:-.01em;
}
.sections{
  margin-top:22px;
  display:flex;
  flex-direction:column;
  gap:18px;
}
.section-label{
  margin:0 0 8px;
  font-family:var(--mono);
  font-size:10.5px;
  font-weight:500;
  text-transform:uppercase;
  letter-spacing:.08em;
  color:var(--dim);
}
.link-list{
  list-style:none;
  margin:0;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:6px;
}
.link-card{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:9px 14px;
  border-radius:10px;
  background:var(--surf);
  border:1px solid var(--line);
  text-decoration:none;
  color:var(--chalk);
  min-width:0;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  transition:background-color 150ms var(--ease-out),border-color 150ms var(--ease-out),transform 120ms var(--ease-out);
}
.link-card:active{
  transform:scale(.988);
}
.link-left{
  display:flex;
  align-items:center;
  gap:12px;
  min-width:0;
  flex:1 1 auto;
}
.link-icon{
  width:34px;
  height:34px;
  border-radius:8px;
  background:rgba(244,242,238,.035);
  border:1px solid rgba(244,242,238,.08);
  color:var(--soft);
  display:grid;
  place-items:center;
  flex:0 0 auto;
  transition:color 150ms var(--ease-out),border-color 150ms var(--ease-out),background-color 150ms var(--ease-out);
}
.link-body{
  display:flex;
  flex-direction:column;
  gap:2px;
  min-width:0;
}
.link-name{
  font-size:14.5px;
  font-weight:600;
  letter-spacing:-.015em;
  line-height:1.2;
  color:var(--chalk);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.link-note{
  font-size:12px;
  line-height:1.3;
  color:var(--dim);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.link-right{
  display:inline-flex;
  align-items:center;
  gap:8px;
  flex:0 0 auto;
  max-width:46%;
}
.link-handle{
  font-family:var(--mono);
  font-size:11.5px;
  color:var(--dim);
  letter-spacing:.01em;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  transition:color 150ms var(--ease-out);
}
.link-arrow{
  color:var(--dim);
  flex:0 0 auto;
  transition:transform 150ms var(--ease-out),color 150ms var(--ease-out);
}
.site-footer{
  margin-top:auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:12px 24px;
  border-top:1px solid var(--line);
  font-family:var(--mono);
  font-size:11px;
  color:var(--dim);
}
.site-footer a{
  color:var(--dim);
  text-decoration:none;
  transition:color 150ms var(--ease-out);
}
@media(hover:hover) and (pointer:fine){
  .nav-link:hover{
    color:var(--chalk);
    background-color:rgba(244,242,238,.07);
  }
  .lang-btn:hover{
    background-color:rgba(244,242,238,.12);
    border-color:rgba(244,242,238,.36);
  }
  .link-card:hover{
    background-color:var(--surf-h);
    border-color:rgba(200,16,46,.42);
  }
  .link-card:hover .link-icon{
    color:var(--chalk);
    border-color:rgba(200,16,46,.34);
    background-color:rgba(200,16,46,.08);
  }
  .link-card:hover .link-handle{
    color:var(--soft);
  }
  .link-card:hover .link-arrow{
    color:var(--crim-h);
    transform:translate(2px,-2px);
  }
  .site-footer a:hover{
    color:var(--soft);
  }
}
@media(prefers-reduced-motion:reduce){
  .lang-btn,.link-card{
    transition:background-color 150ms ease,border-color 150ms ease;
  }
  .lang-btn:active,.link-card:active{
    transform:none;
  }
  .link-arrow{
    transition:color 150ms ease;
  }
  .link-card:hover .link-arrow{
    transform:none;
  }
}
@media(max-width:540px){
  .site-nav{
    padding:11px 14px;
    gap:8px;
  }
  .nav-right{
    gap:5px;
  }
  .nav-sep{
    height:14px;
    margin:0 1px;
  }
  .nav-link{
    padding:5px 7px;
    font-size:11.5px;
  }
  .lang-btn{
    padding:5px 8px;
    font-size:11px;
    gap:4px;
  }
  .hub-main{
    padding:32px 16px 40px;
  }
  .hero-title{
    font-size:34px;
  }
  .hero-sub{
    font-size:13.5px;
  }
  .sections{
    margin-top:26px;
    gap:22px;
  }
  .link-card{
    padding:10px 12px;
    gap:10px;
  }
  .link-left{
    gap:10px;
  }
  .link-icon{
    width:32px;
    height:32px;
  }
  .link-name{
    font-size:14px;
  }
  .link-note{
    font-size:11.5px;
  }
  .link-right{
    gap:6px;
  }
  .link-handle{
    font-size:11px;
  }
  .site-footer{
    padding:11px 16px;
    font-size:10.5px;
  }
}
`;
