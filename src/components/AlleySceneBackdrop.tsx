import React from 'react';

interface AlleySceneBackdropProps {
  /** 0 = idle gentle sway, 1..5 = punch impact violent lamp swing */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies alley ambient tension */
  overdriveTier?: number;
}

/**
 * Stage 1-1 "街头巷尾" (Back-Alley Concrete Room) Pixel-Art Scene Backdrop
 * Pure crisp-edge pixel SVG walls, flickering swinging industrial lamp,
 * glowing retro arcade cabinet, stacked black trash bags, metal trash can,
 * beer crates, drainpipes, and a buzzing alley OPEN neon sign.
 */
export const AlleySceneBackdrop: React.FC<AlleySceneBackdropProps> = ({
  shakeTier,
  overdriveTier = 0,
}) => {
  return (
    <div
      className={`alley-scene-backdrop ${shakeTier > 0 ? 'lamp-hit-swing' : ''} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Alley Back Wall + Left & Right Perspective Concrete Walls */}
      <svg
        className="alley-walls-svg"
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
      >
        {/* Night alley deep backdrop */}
        <rect x="0" y="0" width="320" height="180" fill="#090c14" />

        {/* Distant far back concrete wall (darkened so Boss pops cleanly) */}
        <rect x="64" y="18" width="192" height="106" fill="#141824" />
        {/* Far wall concrete horizontal seam lines */}
        <rect x="64" y="42" width="192" height="1" fill="#0d1019" />
        <rect x="64" y="68" width="192" height="1" fill="#0d1019" />
        <rect x="64" y="94" width="192" height="1" fill="#0d1019" />
        {/* Far wall vertical panel joints */}
        <rect x="112" y="18" width="1" height="106" fill="#0f131f" />
        <rect x="160" y="18" width="1" height="106" fill="#0f131f" />
        <rect x="208" y="18" width="1" height="106" fill="#0f131f" />
        {/* Subtle water-stain streaks on far wall */}
        <rect x="92" y="18" width="3" height="28" fill="#0f121d" />
        <rect x="93" y="46" width="1" height="14" fill="#0f121d" />
        <rect x="225" y="18" width="4" height="32" fill="#0f121d" />
        <rect x="226" y="50" width="2" height="18" fill="#0f121d" />
        {/* Distant chained shutter / metal vent high on back wall */}
        <rect x="142" y="24" width="36" height="14" fill="#0b0e17" />
        <rect x="143" y="25" width="34" height="12" fill="#181e2d" />
        <rect x="145" y="27" width="30" height="2" fill="#0b0e17" />
        <rect x="145" y="31" width="30" height="2" fill="#0b0e17" />
        <rect x="145" y="35" width="30" height="1" fill="#0b0e17" />

        {/* Wet asphalt / concrete alley floor */}
        <polygon points="0,180 64,122 256,122 320,180" fill="#10131e" />
        <rect x="64" y="122" width="192" height="2" fill="#090b12" />
        {/* Floor cracks & damp puddle sheen */}
        <rect x="86" y="136" width="24" height="2" fill="#171d2e" />
        <rect x="92" y="138" width="14" height="1" fill="#1d263b" />
        <rect x="204" y="140" width="28" height="2" fill="#171d2e" />
        <rect x="210" y="142" width="16" height="1" fill="#1d263b" />

        {/* ================= LEFT PERSPECTIVE CONCRETE WALL ================= */}
        <polygon points="0,0 68,18 68,124 0,180" fill="#1e2333" />
        {/* Darker concrete wall shading toward the corner */}
        <polygon points="44,11 68,18 68,124 44,144" fill="#171c29" />
        {/* Concrete slab grid lines (angled perspective) */}
        <polygon points="0,42 68,52 68,53 0,44" fill="#111520" />
        <polygon points="0,86 68,84 68,85 0,88" fill="#111520" />
        <polygon points="0,130 68,112 68,113 0,132" fill="#111520" />
        {/* Vertical concrete block seams */}
        <rect x="22" y="6" width="1" height="155" fill="#131724" />
        <rect x="46" y="12" width="1" height="130" fill="#121622" />
        {/* Concrete texture speckles & patches */}
        <rect x="8" y="22" width="8" height="5" fill="#252c40" />
        <rect x="10" y="27" width="4" height="2" fill="#161a27" />
        <rect x="29" y="54" width="10" height="6" fill="#232a3d" />
        <rect x="52" y="34" width="9" height="4" fill="#1d2334" />
        <rect x="33" y="96" width="8" height="4" fill="#151925" />
        <rect x="6" y="102" width="11" height="5" fill="#242b3f" />
        {/* Concrete cracks */}
        <rect x="15" y="45" width="1" height="7" fill="#0d1019" />
        <rect x="16" y="52" width="1" height="5" fill="#0d1019" />
        <rect x="17" y="57" width="2" height="1" fill="#0d1019" />
        <rect x="54" y="62" width="1" height="8" fill="#0d1019" />
        <rect x="53" y="70" width="1" height="6" fill="#0d1019" />

        {/* Rusty vertical drainpipe along left wall corner */}
        <rect x="61" y="16" width="5" height="108" fill="#262b3d" />
        <rect x="62" y="16" width="2" height="108" fill="#3a4466" />
        <rect x="65" y="16" width="1" height="108" fill="#121520" />
        {/* Pipe metal brackets */}
        <rect x="60" y="34" width="7" height="2" fill="#181425" />
        <rect x="60" y="66" width="7" height="2" fill="#181425" />
        <rect x="60" y="98" width="7" height="2" fill="#181425" />
        {/* Rust patches on pipe */}
        <rect x="62" y="42" width="3" height="4" fill="#6b341c" />
        <rect x="63" y="80" width="2" height="5" fill="#6b341c" />

        {/* Peeling street poster / flyer on left concrete wall */}
        <rect x="28" y="34" width="11" height="15" fill="#121520" />
        <rect x="28" y="33" width="10" height="14" fill="#9e8f76" />
        <rect x="29" y="35" width="8" height="3" fill="#8b1d30" />
        <rect x="29" y="40" width="6" height="1" fill="#262b44" />
        <rect x="29" y="42" width="7" height="1" fill="#262b44" />
        <rect x="29" y="44" width="5" height="1" fill="#262b44" />
        {/* Tape on poster */}
        <rect x="31" y="32" width="4" height="2" fill="#c2b49a" />

        {/* ================= RIGHT PERSPECTIVE CONCRETE WALL ================= */}
        <polygon points="320,0 252,18 252,124 320,180" fill="#1e2333" />
        <polygon points="276,11 252,18 252,124 276,144" fill="#171c29" />
        {/* Concrete slab grid lines */}
        <polygon points="320,42 252,52 252,53 320,44" fill="#111520" />
        <polygon points="320,86 252,84 252,85 320,88" fill="#111520" />
        <polygon points="320,130 252,112 252,113 320,132" fill="#111520" />
        {/* Vertical block seams */}
        <rect x="297" y="6" width="1" height="155" fill="#131724" />
        <rect x="273" y="12" width="1" height="130" fill="#121622" />
        {/* Concrete patches & cracks */}
        <rect x="303" y="28" width="9" height="5" fill="#252c40" />
        <rect x="280" y="56" width="10" height="6" fill="#232a3d" />
        <rect x="259" y="36" width="9" height="4" fill="#1d2334" />
        <rect x="284" y="100" width="10" height="5" fill="#151925" />
        <rect x="302" y="64" width="1" height="8" fill="#0d1019" />
        <rect x="301" y="72" width="1" height="6" fill="#0d1019" />

        {/* Electrical junction box & sagging alley cables on right wall */}
        <rect x="257" y="48" width="10" height="13" fill="#121520" />
        <rect x="258" y="49" width="8" height="11" fill="#2d354c" />
        <rect x="259" y="50" width="6" height="9" fill="#3a4466" />
        <rect x="260" y="52" width="2" height="2" fill="#cf2638" />
        <rect x="263" y="52" width="2" height="2" fill="#38b764" />
        {/* Conduit pipe up */}
        <rect x="261" y="16" width="2" height="33" fill="#262b44" />

        {/* Buzzing mini pixel neon sign on right wall ("OPEN" silhouette) */}
        <g className="alley-neon-sign">
          <rect x="276" y="31" width="26" height="13" fill="#0c0f1a" />
          <rect x="277" y="32" width="24" height="11" fill="#161426" />
          {/* Outer red-pink neon frame */}
          <rect x="277" y="32" width="24" height="1" fill="#f04f58" />
          <rect x="277" y="42" width="24" height="1" fill="#f04f58" />
          <rect x="277" y="32" width="1" height="11" fill="#f04f58" />
          <rect x="300" y="32" width="1" height="11" fill="#f04f58" />
          {/* Pixel letters "OPEN" in cyan neon */}
          {/* O */}
          <rect x="280" y="35" width="3" height="5" fill="#42c6f5" />
          <rect x="281" y="36" width="1" height="3" fill="#161426" />
          {/* P */}
          <rect x="285" y="35" width="3" height="3" fill="#42c6f5" />
          <rect x="286" y="36" width="1" height="1" fill="#161426" />
          <rect x="285" y="38" width="1" height="2" fill="#42c6f5" />
          {/* E */}
          <rect x="290" y="35" width="3" height="1" fill="#42c6f5" />
          <rect x="290" y="37" width="2" height="1" fill="#42c6f5" />
          <rect x="290" y="39" width="3" height="1" fill="#42c6f5" />
          <rect x="290" y="35" width="1" height="5" fill="#42c6f5" />
          {/* N */}
          <rect x="295" y="35" width="1" height="5" fill="#42c6f5" />
          <rect x="296" y="36" width="1" height="1" fill="#42c6f5" />
          <rect x="297" y="37" width="1" height="1" fill="#42c6f5" />
          <rect x="298" y="35" width="1" height="5" fill="#42c6f5" />
        </g>

        {/* ================= LEFT WALL PROPS: RETRO ARCADE CABINET + TRASH BAGS ================= */}
        {/* Placed cleanly in the visible gap between Left HUD and Center Table (x=72..108, y=72..148) */}
        <g className="alley-prop-arcade">
          {/* Floor shadow under arcade */}
          <rect x="64" y="130" width="28" height="5" fill="#070910" />
          {/* Arcade cabinet side & body */}
          <rect x="66" y="66" width="23" height="66" fill="#181425" />
          <rect x="67" y="67" width="16" height="64" fill="#262b44" />
          {/* Cabinet right front bevel */}
          <rect x="83" y="68" width="5" height="63" fill="#3a4466" />
          {/* Illuminated Top Marquee */}
          <rect x="68" y="69" width="19" height="7" fill="#181425" />
          <rect x="69" y="70" width="17" height="5" fill="#e03c8a" className="arcade-marquee-glow" />
          <rect x="71" y="71" width="13" height="3" fill="#f7d046" />
          <rect x="73" y="72" width="2" height="1" fill="#181425" />
          <rect x="77" y="72" width="2" height="1" fill="#181425" />
          <rect x="81" y="72" width="2" height="1" fill="#181425" />

          {/* Recessed CRT Screen */}
          <rect x="69" y="78" width="17" height="15" fill="#0b0e18" />
          <rect x="70" y="79" width="15" height="13" fill="#143a5c" className="arcade-crt-flicker" />
          {/* Pixel game graphics inside CRT */}
          <rect x="72" y="81" width="11" height="2" fill="#42c6f5" className="arcade-crt-flicker" />
          <rect x="73" y="85" width="3" height="3" fill="#f7769b" />
          <rect x="78" y="84" width="4" height="4" fill="#f7d046" />
          <rect x="71" y="89" width="13" height="1" fill="#38b764" />
          {/* CRT glass glint */}
          <rect x="71" y="80" width="2" height="1" fill="#b8f2ff" />

          {/* Control Deck with Joystick & Buttons */}
          <polygon points="67,95 88,95 91,100 67,100" fill="#181425" />
          <polygon points="68,96 87,96 89,99 68,99" fill="#3a4466" />
          {/* Joystick */}
          <rect x="72" y="93" width="1" height="4" fill="#8b9bb4" />
          <rect x="71" y="92" width="3" height="2" fill="#cf2638" />
          {/* Arcade Buttons */}
          <rect x="78" y="96" width="2" height="2" fill="#f7d046" />
          <rect x="82" y="97" width="2" height="2" fill="#42c6f5" />
          <rect x="85" y="96" width="2" height="2" fill="#f04f58" />

          {/* Coin Door */}
          <rect x="72" y="106" width="12" height="14" fill="#181425" />
          <rect x="73" y="107" width="10" height="12" fill="#20253a" />
          {/* Glowing orange coin return slots */}
          <rect x="75" y="109" width="2" height="3" fill="#e89c2e" />
          <rect x="79" y="109" width="2" height="3" fill="#e89c2e" />
          <rect x="75" y="114" width="6" height="3" fill="#111420" />

          {/* Side racing stripe decal */}
          <rect x="68" y="102" width="2" height="26" fill="#cf2638" />
          <rect x="70" y="104" width="1" height="24" fill="#f7d046" />
        </g>

        {/* Stacked Black Trash Bags beside the Arcade Cabinet */}
        <g className="alley-prop-trashbags">
          {/* Shadow */}
          <rect x="86" y="131" width="22" height="4" fill="#070910" />
          {/* Back-left tall trash bag */}
          <rect x="87" y="116" width="11" height="16" fill="#10131e" />
          <rect x="88" y="115" width="9" height="16" fill="#1b2030" />
          <rect x="90" y="112" width="5" height="3" fill="#181425" />
          <rect x="91" y="111" width="3" height="2" fill="#262b44" />
          {/* Tie knot */}
          <rect x="90" y="114" width="5" height="1" fill="#8b1d30" />
          {/* Glossy plastic folds */}
          <rect x="89" y="118" width="2" height="4" fill="#3a4466" />
          <rect x="90" y="124" width="2" height="3" fill="#2d354c" />

          {/* Front-right plump trash bag */}
          <rect x="95" y="121" width="12" height="12" fill="#10131e" />
          <rect x="96" y="120" width="10" height="12" fill="#21273b" />
          <rect x="99" y="117" width="4" height="3" fill="#181425" />
          <rect x="98" y="119" width="6" height="1" fill="#e89c2e" />
          {/* Glossy plastic specular */}
          <rect x="97" y="122" width="3" height="2" fill="#4b577a" />
          <rect x="103" y="125" width="2" height="4" fill="#151926" />

          {/* Small crushed red soda can on floor */}
          <rect x="109" y="131" width="4" height="2" fill="#cf2638" />
          <rect x="110" y="131" width="2" height="1" fill="#f04f58" />
        </g>

        {/* ================= RIGHT WALL PROPS: METAL TRASH CAN + BEER CRATES + TRASH BAG ================= */}
        {/* Placed cleanly in the visible gap between Center Table and Right Edge (x=218..258, y=94..136) */}
        <g className="alley-prop-right">
          {/* Floor shadow */}
          <rect x="220" y="130" width="34" height="5" fill="#070910" />

          {/* Dented Metal Alley Trash Can */}
          <rect x="234" y="102" width="16" height="29" fill="#181425" />
          <rect x="235" y="103" width="14" height="27" fill="#3a4466" />
          {/* Metal ribs */}
          <rect x="237" y="106" width="1" height="22" fill="#262b44" />
          <rect x="240" y="106" width="1" height="22" fill="#526085" />
          <rect x="243" y="106" width="1" height="22" fill="#262b44" />
          <rect x="246" y="106" width="1" height="22" fill="#262b44" />
          {/* Tilted metal lid */}
          <rect x="233" y="100" width="18" height="3" fill="#181425" />
          <rect x="234" y="101" width="16" height="2" fill="#8b9bb4" />
          <rect x="240" y="98" width="4" height="2" fill="#526085" />

          {/* Stacked Plastic Beer Crates (Green & Amber) */}
          {/* Bottom crate */}
          <rect x="219" y="118" width="15" height="13" fill="#181425" />
          <rect x="220" y="119" width="13" height="11" fill="#0f4f3c" />
          <rect x="221" y="120" width="11" height="2" fill="#19874c" />
          <rect x="222" y="123" width="3" height="5" fill="#0a2e23" />
          <rect x="227" y="123" width="4" height="5" fill="#0a2e23" />
          {/* Top crate slightly offset */}
          <rect x="221" y="107" width="14" height="11" fill="#181425" />
          <rect x="222" y="108" width="12" height="9" fill="#8b1d30" />
          <rect x="223" y="109" width="10" height="2" fill="#cf2638" />
          <rect x="224" y="112" width="3" height="4" fill="#4f0f1c" />
          <rect x="229" y="112" width="3" height="4" fill="#4f0f1c" />
          {/* Two glass bottle necks sticking out of top crate */}
          <rect x="224" y="103" width="2" height="4" fill="#38b764" />
          <rect x="229" y="104" width="2" height="3" fill="#e89c2e" />

          {/* Extra leaning black trash bag near right corner */}
          <rect x="248" y="120" width="10" height="12" fill="#10131e" />
          <rect x="249" y="119" width="8" height="12" fill="#1d2336" />
          <rect x="251" y="117" width="4" height="2" fill="#181425" />
          <rect x="250" y="122" width="2" height="3" fill="#3a4466" />
        </g>

        {/* Subtle cyan-pink ambient light spill on floor from arcade cabinet */}
        <polygon
          points="68,132 104,132 114,148 56,148"
          fill="#42c6f5"
          opacity="0.06"
          className="arcade-crt-flicker"
        />
      </svg>

      {/* 2. Swinging, Flickering Industrial Hanging Lamp at Top Center */}
      <div className="alley-lamp-pivot">
        {/* Warm tungsten light cone swinging WITH the lamp! */}
        <div className="alley-lamp-cone" />
        <svg
          className="alley-lamp-svg"
          viewBox="0 0 36 42"
          shapeRendering="crispEdges"
        >
          {/* Ceiling mount */}
          <rect x="15" y="0" width="6" height="2" fill="#262b44" />
          {/* Hanging electrical cord */}
          <rect x="17" y="2" width="2" height="20" fill="#181425" />
          <rect x="18" y="2" width="1" height="20" fill="#3a4466" />
          {/* Socket collar */}
          <rect x="15" y="22" width="6" height="3" fill="#262b44" />
          <rect x="16" y="22" width="4" height="2" fill="#8b9bb4" />
          {/* Industrial metal lampshade */}
          <rect x="11" y="25" width="14" height="3" fill="#181425" />
          <rect x="12" y="25" width="12" height="2" fill="#3a4466" />
          <rect x="7" y="28" width="22" height="4" fill="#181425" />
          <rect x="8" y="28" width="20" height="3" fill="#262b44" />
          <rect x="9" y="28" width="18" height="1" fill="#526085" />
          {/* Bright inner underside of shade */}
          <rect x="9" y="31" width="18" height="2" fill="#e89c2e" className="alley-bulb-glow" />
          {/* Exposed glowing tungsten bulb */}
          <rect x="15" y="32" width="6" height="4" fill="#f7d046" className="alley-bulb-glow" />
          <rect x="16" y="33" width="4" height="3" fill="#fef3a0" className="alley-bulb-glow" />
          <rect x="17" y="34" width="2" height="2" fill="#ffffff" className="alley-bulb-glow" />
        </svg>
      </div>

      {/* 3. Subtle Floating Alley Dust Motes inside the Lamp Cone */}
      <div className="alley-dust-layer">
        <span className="alley-mote m1" />
        <span className="alley-mote m2" />
        <span className="alley-mote m3" />
        <span className="alley-mote m4" />
        <span className="alley-mote m5" />
        <span className="alley-mote m6" />
      </div>

      {/* 4. Soft Edge Vignette to keep focus on Boss & 3x3 Board */}
      <div className="alley-vignette" />
    </div>
  );
};
