export default function Home() {
  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --cream: #f3f0e8; --olive-dark: #2a3a1e; --olive-mid: #3d5a28;
          --olive-btn: #2c3a1c; --olive-accent: #7baa42; --text-muted: #6b7057; --white: #ffffff;
        }
        body { font-family: 'DM Sans', sans-serif; background-color: var(--cream); color: var(--olive-dark); }
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        nav { display:flex; align-items:center; justify-content:space-between; padding:0 48px; height:64px; background:var(--cream); position:sticky; top:0; z-index:100; }
        .nav-logo { display:flex; align-items:center; gap:8px; text-decoration:none; color:var(--olive-dark); font-family:'Fraunces',serif; font-size:22px; font-weight:700; }
        .nav-links { display:flex; align-items:center; gap:28px; list-style:none; }
        .nav-links a { text-decoration:none; color:var(--olive-dark); font-size:14px; font-weight:500; }
        .btn-signin { background:none; border:none; cursor:pointer; font-size:14px; font-weight:500; color:var(--olive-dark); font-family:'DM Sans',sans-serif; }
        .btn-get-olive { background:var(--olive-btn); color:var(--white); border:none; border-radius:100px; padding:10px 20px; font-size:14px; font-weight:600; font-family:'DM Sans',sans-serif; cursor:pointer; }
        .hero { display:flex; flex-direction:column; align-items:center; text-align:center; padding:48px 24px 0; }
        .trust-bar { display:flex; align-items:center; gap:10px; margin-bottom:28px; }
        .avatar-stack { display:flex; }
        .avatar { width:32px; height:32px; border-radius:50%; border:2px solid var(--cream); margin-left:-8px; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:600; }
        .avatar:first-child { margin-left:0; }
        .trust-text { font-size:13px; color:var(--text-muted); font-weight:500; }
        .hero h1 { font-family:'Fraunces',serif; font-size:clamp(42px,6vw,64px); font-weight:800; line-height:1.1; letter-spacing:-1.5px; max-width:680px; margin-bottom:20px; }
        .hero p { font-size:16px; color:var(--text-muted); max-width:420px; line-height:1.6; margin-bottom:36px; }
        .cta-group { display:flex; align-items:center; gap:20px; margin-bottom:56px; flex-wrap:wrap; justify-content:center; }
        .btn-download { background:var(--olive-btn); color:var(--white); border:none; border-radius:100px; padding:14px 28px; font-size:15px; font-weight:600; font-family:'DM Sans',sans-serif; cursor:pointer; display:flex; align-items:center; gap:10px; }
        .btn-community { background:none; border:none; cursor:pointer; font-size:15px; font-weight:600; font-family:'DM Sans',sans-serif; color:var(--olive-dark); }
        .phone-wrapper { position:relative; display:flex; justify-content:center; align-items:flex-end; width:100%; max-width:900px; margin:0 auto; height:520px; }
        .phone-blur { position:absolute; bottom:0; width:200px; height:380px; border-radius:36px; background:rgba(180,200,140,0.25); }
        .phone-blur-left { left:60px; transform:rotate(-8deg) translateY(40px); }
        .phone-blur-right { right:60px; transform:rotate(8deg) translateY(40px); }
        .phone-frame { position:relative; width:280px; background:#f9f9f7; border-radius:44px; border:6px solid #2a2a2a; box-shadow:0 40px 80px rgba(0,0,0,0.18); overflow:hidden; z-index:2; }
        .phone-notch { width:100px; height:28px; background:#2a2a2a; border-radius:0 0 22px 22px; margin:0 auto; }
        .phone-content { padding:12px 16px 24px; }
        .product-card { background:#fff; border-radius:16px; padding:14px; box-shadow:0 2px 12px rgba(0,0,0,0.07); margin-bottom:12px; }
        .product-row { display:flex; gap:12px; align-items:flex-start; margin-bottom:10px; }
        .product-img { width:54px; height:54px; border-radius:10px; background:linear-gradient(135deg,#e8d5b7,#c9a96e); flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:22px; }
        .product-info h3 { font-size:12px; font-weight:700; line-height:1.3; margin-bottom:2px; }
        .product-info p { font-size:10px; color:var(--text-muted); margin:0; }
        .score-row { display:flex; align-items:center; gap:8px; margin-top:4px; }
        .score-badge { background:#fef3cd; border:1.5px solid #f0a500; border-radius:8px; padding:2px 8px; font-size:13px; font-weight:700; color:#a06a00; }
        .score-label { font-size:10px; color:var(--text-muted); }
        .olive-says { background:#f7faef; border-radius:12px; padding:10px 12px; margin-top:6px; }
        .olive-says-header { display:flex; align-items:center; gap:6px; margin-bottom:4px; }
        .olive-avatar { width:22px; height:22px; border-radius:50%; background:var(--olive-accent); display:flex; align-items:center; justify-content:center; font-size:12px; }
        .olive-says-title { font-size:11px; font-weight:700; color:var(--olive-mid); }
        .olive-says p { font-size:10px; color:#555; line-height:1.5; margin:0; }
        .breakdown-label { font-size:11px; font-weight:700; margin-top:10px; border-top:1px solid #eee; padding-top:8px; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .fade1 { animation:fadeUp 0.7s ease both; }
        .fade2 { animation:fadeUp 0.7s 0.1s ease both; }
        .fade3 { animation:fadeUp 0.7s 0.2s ease both; }
        .fade4 { animation:fadeUp 0.9s 0.3s ease both; }
      `}</style>

      <nav>
        <a className="nav-logo" href="#">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <ellipse cx="18" cy="20" rx="12" ry="13" fill="#3d5a28"/>
            <ellipse cx="18" cy="20" rx="8" ry="9" fill="#5a8a36"/>
            <path d="M18 7 Q22 2 26 5 Q22 8 18 7Z" fill="#3d5a28"/>
            <ellipse cx="15" cy="19" rx="2.5" ry="3" fill="#7baa42" opacity="0.6"/>
          </svg>
          olive
        </a>
        <ul className="nav-links">
          <li><a href="#">Solutions ▾</a></li>
          <li><a href="#">Features</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Blog ▾</a></li>
          <li><a href="#">Restaurants</a></li>
          <li><a href="#">Food ▾</a></li>
        </ul>
        <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
          <button className="btn-signin">Sign in</button>
          <button className="btn-get-olive">Get Olive →</button>
        </div>
      </nav>

      <main className="hero">
        <div className="trust-bar fade1">
          <div className="avatar-stack">
            <div className="avatar" style={{background:'#d4c5f0',color:'#5a3db5',marginLeft:0}}>S</div>
            <div className="avatar" style={{background:'#f5c6cb',color:'#a94450'}}>M</div>
            <div className="avatar" style={{background:'#c3e6cb',color:'#2e6b3e'}}>J</div>
            <div className="avatar" style={{background:'#ffeeba',color:'#856404'}}>A</div>
          </div>
          <span className="trust-text">Trusted by thousands of healthy families</span>
        </div>

        <h1 className="fade1">The Safest Way to<br/>Shop for Groceries</h1>
        <p className="fade2">Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food Insights</p>

        <div className="cta-group fade3">
          <button className="btn-download">🍎 Download for iOS</button>
          <button className="btn-community">Join the Olive Community →</button>
        </div>

        <div className="phone-wrapper fade4">
          <div className="phone-blur phone-blur-left"></div>
          <div className="phone-frame">
            <div className="phone-notch"></div>
            <div className="phone-content">
              <div className="product-card">
                <div className="product-row">
                  <div className="product-img">🫒</div>
                  <div className="product-info" style={{flex:1}}>
                    <h3>Fig and Olive Crackers, Fig and Olive</h3>
                    <p>Lesley Stowe</p>
                    <div className="score-row">
                      <span className="score-badge">46/100</span>
                      <span className="score-label">Nutri</span>
                      <span style={{marginLeft:'auto', fontSize:'14px', color:'#888'}}>♡ ⤤</span>
                    </div>
                  </div>
                </div>
                <div className="olive-says">
                  <div className="olive-says-header">
                    <div className="olive-avatar">🫒</div>
                    <span className="olive-says-title">Oliver Says:</span>
                  </div>
                  <p>&quot;This product&apos;s low score mainly comes from the processed sugars like honey and brown sugar which can impact your family&apos;s health when consumed frequently, especially for kids who are still developing.&quot;</p>
                </div>
                <div className="breakdown-label">Breakdown</div>
              </div>
            </div>
          </div>
          <div className="phone-blur phone-blur-right"></div>
        </div>
      </main>
    </>
  );
}