setcpm(10);

$: s("rolandtr909_bd ~ ~ ~ rol andtr909_bd ~ ~ ~")
  .gain(1);

$: s("rolandtr909_sd ~ rolandtr909_sd ~")
  .gain(0.75);

$: s("rolandtr909_hh*8")
  .gain("<0.25 0.4 0.3 0.5>");

$: s("rolandtr909_cr ~ ~ ~")
  .gain("<0.5 0.2 0.3 0.6>");

$: s("rolandtr909_cp ~ ~ rolandtr909_cp")
  .gain(0.5);

$: s("rolandtr909_oh ~ rolandtr909_oh ~")
  .gain(0.3);

$: note("<f1 f1 f1 eb1 c1 c1 eb1 c1>")
  .s("supersaw")
  .lpf(180)
  .gain(0.8);

$: note("<f2 ~ f2 ~ eb2 ~ c2 ~>")
  .s("z_sawtooth")
  .lpf(250)
  .gain(0.5);

$: note("<f3 ab3 c4 eb4>")
  .s("supersaw")
  .lpf(1800)
  .room(0.4)
  .gain(0.35);

$: note("<f4 ab4 c5 eb5 c5 ab4>")
  .s("supersaw")
  .lpf(3500)
  .room(0.5)
  .delay(0.25)
  .gain(0.25);

$: note("<f5 ~ c5 ~ eb5 ~ ab5 ~>")
  .s("z_sawtooth")
  .lpf(4000)
  .gain(0.2);

$: note("<f2 f2 ~ f2 eb2 ~ c2 ~>")
  .s("square")
  .lpf(120)
  .gain(0.65);

$: s("rolandtr909_ht*4, rolandtr909_lt*2")
  .gain(0.35);

$: s("rolandtr909_perc*8")
  .gain(0.2);

$: s("rolandtr909_rim*4")
  .gain(0.25);

$: s("rolandtr909_cr")
  .slow(4)
  .gain(0.5);

$: s("gm_applause")
  .slow(8)
  .gain(0.3)
  .room(1);

$: note("<f4 ab4 c5 f5>")
  .s("gm_synth_brass_1")
  .lpf(2500)
  .gain(0.3);

$: note("<f3 c4 eb4 ab4>")
  .s("gm_string_ensemble_1")
  .lpf(1800)
  .room(0.8)
  .gain(0.2);

$: note("<f5 ab5 c6 eb6>")
  .s("gm_lead_1_square")
  .lpf(5000)
  .delay(0.25)
  .gain(0.2);

$: s("rolandtr909_bd*2")
  .gain("<0.8 1>");

$: s("rolandtr909_hh*16")
  .gain(0.3);

$: s("rolandtr909_sd*4")
  .gain(0.5);

$: note("<f1 f1 f1 f1 eb1 eb1 c1 c1>")
  .s("z_sawtooth")
  .lpf(140)
  .gain(0.9);

$: note("<f2 f2 ab2 c3 eb3 c3 ab2 f2>")
  .s("supersaw")
  .lpf(700)
  .gain(0.65);

$: note("<f4 ab4 c5 eb5 f5 eb5 c5 ab4>")
  .s("supersaw")
  .lpf(4500)
  .room(0.3)
  .gain(0.4);

$: note("<f5 c5 ab5 c6 eb6 c6 ab5 f5>")
  .s("z_sawtooth")
  .lpf(5500)
  .gain(0.3);

$: note("<f3 ~ c4 ~ eb4 ~ ab4 ~>")
  .s("gm_synth_brass_2")
  .lpf(3000)
  .gain(0.35);

$: s("rolandtr808_cr ~ ~ ~")
  .gain(0.65);

$: s("rolandtr909_cp*4")
  .gain(0.45);

$: s("rolandtr909_hh*32")
  .gain(0.3);

$: s("rolandtr909_bd*4")
  .gain(0.9);

$: note("<f1 f1 ~ f1 eb1 ~ c1 ~>")
  .s("square")
  .lpf(90)
  .gain(1);

$: note("<f2 ab2 c3 eb3 c3 ab2 f2 c3>")
  .s("supersaw")
  .lpf(1200)
  .gain(0.6);

$: note("<f4 c5 eb5 f5 ab5 f5 eb5 c5>")
  .s("supersaw")
  .lpf(5000)
  .gain(0.45);

$: note("<f5 ab5 c6 eb6 f6 eb6 c6 ab5>")
  .s("z_sawtooth")
  .lpf(6000)
  .delay(0.125)
  .gain(0.35);

$: note("<f3 f3 f3 ab3 c4 eb4 c4 ab3>")
  .s("gm_synth_brass_1")
  .lpf(3500)
  .gain(0.35);

$: s("rolandtr909_sd*8")
  .gain("<0.2 0.3 0.5 0.8>");

$: s("rolandtr909_ht*8")
  .gain(0.4);

$: s("rolandtr909_cr")
  .gain(0.65);

$: s("rolandtr909_bd ~ rolandtr909_bd ~")
  .gain(1);

$: s("gm_applause")
  .slow(4)
  .gain(0.4)
  .room(1);

$: note("<f1 f1 f1 f1 f1 f1 f1 f1>")
  .s("z_sawtooth")
  .lpf(110)
  .gain(1);

$: note("<f2 ab2 c3 eb3 f3 eb3 c3 ab2>")
  .s("supersaw")
  .lpf(1500)
  .gain(0.75);

$: note("<f4 ab4 c5 f5 ab5 f5 c5 ab4>")
  .s("supersaw")
  .lpf(5000)
  .room(0.4)
  .gain(0.5);

$: note("<f5 c6 eb6 f6 ab6 f6 eb6 c6>")
  .s("z_sawtooth")
  .lpf(6000)
  .gain(0.35);

$: note("<f3 c4 eb4 ab4 c5 ab4 eb4 c4>")
  .s("gm_synth_brass_2")
  .lpf(3500)
  .gain(0.4);

$: s("rolandtr909_bd*4")
  .gain(1);

$: s("rolandtr909_sd ~ rolandtr909_sd ~")
  .gain(0.85);

$: s("rolandtr909_hh*16")
  .gain(0.4);

$: s("rolandtr909_cr")
  .gain(0.8);

$: s("rolandtr909_cp*4")
  .gain(0.55);

$: s("rolandtr909_perc*8")
  .gain(0.35);

$: note("<f1 ~ f1 f1 eb1 ~ c1 c1>")
  .s("z_sawtooth")
  .lpf(100)
  .gain(1);

$: note("<f2 c3 f3 c3 ab2 eb3 c3 ab2>")
  .s("supersaw")
  .lpf(1800)
  .gain(0.7);

$: note("<f4 ab4 c5 eb5 f5 ab5 c6 f6>")
  .s("supersaw")
  .lpf(6000)
  .gain(0.55);

$: note("<f5 eb5 c5 ab4 f5 ab5 c6 eb6>")
  .s("z_sawtooth")
  .lpf(7000)
  .gain(0.35);

$: note("<f3 ab3 c4 f4>")
  .s("gm_orchestra_hit")
  .gain(0.4);

$: s("rolandtr909_sd*16")
  .gain(0.45);

$: s("rolandtr909_hh*32")
  .gain(0.35);

$: s("rolandtr909_cr ~ ~ ~")
  .gain(0.8);

$: s("rolandtr909_bd*4")
  .gain(1);

$: note("<f1 f1 eb1 eb1 c1 c1 f1 f1>")
  .s("square")
  .lpf(100)
  .gain(1);

$: note("<f4 ab4 c5 f5 ab5 c6 f6 c6>")
  .s("supersaw")
  .lpf(6000)
  .gain(0.6);

$: note("<f5 c6 ab5 f5 eb6 c6 ab5 f5>")
  .s("z_sawtooth")
  .lpf(6500)
  .gain(0.4);

$: s("rolandtr909_bd ~ ~ ~")
  .gain(0.5);

$: s("rolandtr909_cr")
  .slow(4)
  .gain(0.3);

$: note("<f3 ab3 c4 f4>")
  .s("gm_pad_sweep")
  .lpf(1500)
  .room(1)
  .gain(0.2);
