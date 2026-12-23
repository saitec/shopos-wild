// times the real Safari engine. swiftc -O tools/webkit.swift -o gen/webkit && gen/webkit http://localhost:4627/index.html 1440 900 [shot.png scrollY]
import Cocoa
import WebKit
let a = CommandLine.arguments, W = Double(a[2])!, H = Double(a[3])!
class D: NSObject, WKNavigationDelegate {
  var w: WKWebView!, win: NSWindow!
  func webView(_ v: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("fail", e); exit(1) }
  func webView(_ v: WKWebView, didFinish n: WKNavigation!) {
    let shot = a.count > 5
    if let q = ProcessInfo.processInfo.environment["ASK"] { v.callAsyncJavaScript("await new Promise(r=>setTimeout(r,2000));return JSON.stringify(\(q))", in: nil, in: .page) { r in print(r); exit(0) }; return }
    let js = shot ? "await new Promise(r=>setTimeout(r,2500));document.documentElement.style.scrollBehavior='auto';const Y=\(shot ? a[5] : "0");for(let y=Math.max(0,Y-700);y<Y;y+=20){scrollTo(0,y);await new Promise(requestAnimationFrame)}scrollTo(0,Y);await new Promise(r=>setTimeout(r,\(a.count > 6 ? a[6] : "900")));return JSON.stringify({y:scrollY,err:window.__err||[]})" : """
    await new Promise(r=>setTimeout(r,3500));document.documentElement.style.scrollBehavior='auto';const out=[];
    for(const pass of [1,2]){scrollTo(0,0);await new Promise(r=>setTimeout(r,800));const T=[];let l=performance.now(),y=0;const M=document.documentElement.scrollHeight-innerHeight;
      while(y<M){y+=28;scrollTo(0,y);await new Promise(requestAnimationFrame);const n=performance.now();T.push([n-l,y]);if(n-l>400)webkit.messageHandlers.log.postMessage('stall '+Math.round(n-l)+'ms at '+y+' vis '+document.visibilityState);l=n}
      const s=T.map(t=>t[0]).sort((a,b)=>a-b),n=s.length;out.push({pass,frames:n,mean:+(s.reduce((a,b)=>a+b)/n).toFixed(1),p95:+s[n*.95|0].toFixed(1),p99:+s[n*.99|0].toFixed(1),over25:s.filter(x=>x>25).length,over50:s.filter(x=>x>50).length,worst:T.sort((a,b)=>b[0]-a[0]).slice(0,10).map(t=>Math.round(t[0])+'ms@'+t[1]).join(' ')})}
    return out.map(o=>JSON.stringify(o)).join('\\n')+'\\n'+JSON.stringify({err:window.__err||[],h:document.documentElement.scrollHeight,vis:document.visibilityState})
    """
    v.callAsyncJavaScript(js, in: nil, in: .page) { r in
      switch r { case .success(let x): print(x ?? "nil"); case .failure(let e): print("js", e) }
      if shot { v.takeSnapshot(with: nil) { i, _ in if let i = i, let t = i.tiffRepresentation, let b = NSBitmapImageRep(data: t) { try? b.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[4])) }; exit(0) } } else { exit(0) }
    }
  }
}
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let c = WKWebViewConfiguration(); c.websiteDataStore = .nonPersistent()
c.userContentController.addUserScript(WKUserScript(source: "window.__err=[];addEventListener('error',e=>__err.push(e.message||('missing '+(e.target.src||e.target.href))),true);addEventListener('unhandledrejection',e=>__err.push(''+e.reason));", injectionTime: .atDocumentStart, forMainFrameOnly: true))
class L: NSObject, WKScriptMessageHandler { func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) { print(m.body); fflush(stdout) } }
c.userContentController.add(L(), name: "log")
if let css = ProcessInfo.processInfo.environment["CSS"] { c.userContentController.addUserScript(WKUserScript(source: "const s=document.createElement('style');s.textContent=`\(css)`;document.head.append(s)", injectionTime: .atDocumentEnd, forMainFrameOnly: true)) }
let d = D(); d.win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: W, height: H), styleMask: .borderless, backing: .buffered, defer: false)
d.w = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: c); d.w.navigationDelegate = d; d.win.contentView = d.w; d.win.alphaValue = 0.02; d.win.ignoresMouseEvents = true; d.win.level = .screenSaver; d.win.collectionBehavior = [.canJoinAllSpaces, .stationary, .fullScreenAuxiliary]; d.win.orderFrontRegardless()
d.w.load(URLRequest(url: URL(string: a[1])!)); app.run()
