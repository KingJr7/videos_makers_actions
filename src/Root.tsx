import React from "react";
import { Composition } from "remotion";
import { TikTokVideo } from "./Video";
import { DURATION, FPS } from "./timing";
import { LevelCashVideo } from "./levelcash/Video";
import { LC_DURATION, LC_FPS } from "./levelcash/timing";
import { LevelCashVoix3Video } from "./levelcash/voix3/Video";
import { LC3_DURATION, LC3_FPS } from "./levelcash/voix3/timing";
import { LevelCashVoix4Video } from "./levelcash/voix4/Video";
import { LC4_DURATION, LC4_FPS } from "./levelcash/voix4/timing";
import { LevelCashVoix5Video } from "./levelcash/voix5/Video";
import { LC5_DURATION, LC5_FPS } from "./levelcash/voix5/timing";
import { LevelCashVoix6Video } from "./levelcash/voix6/Video";
import { LC6_DURATION, LC6_FPS } from "./levelcash/voix6/timing";
import { LevelCashVoix7Video } from "./levelcash/voix7/Video";
import { LC7_DURATION, LC7_FPS } from "./levelcash/voix7/timing";
import { LevelCashVoix8Video } from "./levelcash/voix8/Video";
import { LC8_DURATION, LC8_FPS } from "./levelcash/voix8/timing";
import { LevelCashVoix9Video } from "./levelcash/voix9/Video";
import { LC9_DURATION, LC9_FPS } from "./levelcash/voix9/timing";
import { LevelCashVoix10Video } from "./levelcash/voix10/Video";
import { LC10_DURATION, LC10_FPS } from "./levelcash/voix10/timing";
import { LevelCashVoix11Video } from "./levelcash/voix11/Video";
import { LC11_DURATION, LC11_FPS } from "./levelcash/voix11/timing";
import { LevelCashVoix12Video } from "./levelcash/voix12/Video";
import { LC12_DURATION, LC12_FPS } from "./levelcash/voix12/timing";
import { LevelCashVoix13Video } from "./levelcash/voix13/Video";
import { LC13_DURATION, LC13_FPS } from "./levelcash/voix13/timing";
import { LevelCashVoix14Video } from "./levelcash/voix14/Video";
import { LC14_DURATION, LC14_FPS } from "./levelcash/voix14/timing";
import { LevelCashVoix15Video } from "./levelcash/voix15/Video";
import { LC15_DURATION, LC15_FPS } from "./levelcash/voix15/timing";
import { LevelCashVoix16Video } from "./levelcash/voix16/Video";
import { LC16_DURATION, LC16_FPS } from "./levelcash/voix16/timing";
import { LevelCashVoix17Video } from "./levelcash/voix17/Video";
import { LC17_DURATION, LC17_FPS } from "./levelcash/voix17/timing";
import { LevelCashVoix18Video } from "./levelcash/voix18/Video";
import { LC18_DURATION, LC18_FPS } from "./levelcash/voix18/timing";
import { LevelCashVoix19Video } from "./levelcash/voix19/Video";
import { LC19_DURATION, LC19_FPS } from "./levelcash/voix19/timing";
import { LevelCashVoix20Video } from "./levelcash/voix20/Video";
import { LC20_DURATION, LC20_FPS } from "./levelcash/voix20/timing";
import { LevelCashVoix21Video } from "./levelcash/voix21/Video";
import { LC21_DURATION, LC21_FPS } from "./levelcash/voix21/timing";
import { LevelCashVoix22Video } from "./levelcash/voix22/Video";
import { LC22_DURATION, LC22_FPS } from "./levelcash/voix22/timing";
import { LevelCashVoix23Video } from "./levelcash/voix23/Video";
import { LC23_DURATION, LC23_FPS } from "./levelcash/voix23/timing";
import { LevelCashVoix24Video } from "./levelcash/voix24/Video";
import { LC24_DURATION, LC24_FPS } from "./levelcash/voix24/timing";
import { LevelCashVoix25Video } from "./levelcash/voix25/Video";
import { LC25_DURATION, LC25_FPS } from "./levelcash/voix25/timing";
import { LevelCashVoix26Video } from "./levelcash/voix26/Video";
import { LC26_DURATION, LC26_FPS } from "./levelcash/voix26/timing";
import { LevelCashVoix27Video } from "./levelcash/voix27/Video";
import { LC27_DURATION, LC27_FPS } from "./levelcash/voix27/timing";
import { LevelCashVoix28Video } from "./levelcash/voix28/Video";
import { LC28_DURATION, LC28_FPS } from "./levelcash/voix28/timing";
import { LevelCashVoix29Video } from "./levelcash/voix29/Video";
import { LC29_DURATION, LC29_FPS } from "./levelcash/voix29/timing";
import { LevelCashVoix30Video } from "./levelcash/voix30/Video";
import { LC30_DURATION, LC30_FPS } from "./levelcash/voix30/timing";
import { LevelCashVoix31Video } from "./levelcash/voix31/Video";
import { LC31_DURATION, LC31_FPS } from "./levelcash/voix31/timing";
import { LevelCashVoix32Video } from "./levelcash/voix32/Video";
import { LC32_DURATION, LC32_FPS } from "./levelcash/voix32/timing";
import { LevelCashVoix33Video } from "./levelcash/voix33/Video";
import { LC33_DURATION, LC33_FPS } from "./levelcash/voix33/timing";
import { LevelCashVoix34Video } from "./levelcash/voix34/Video";
import { LC34_DURATION, LC34_FPS } from "./levelcash/voix34/timing";
import { LevelCashVoix35Video } from "./levelcash/voix35/Video";
import { LC35_DURATION, LC35_FPS } from "./levelcash/voix35/timing";
import { LevelCashVoix36Video } from "./levelcash/voix36/Video";
import { LC36_DURATION, LC36_FPS } from "./levelcash/voix36/timing";
import { LevelCashVoix37Video } from "./levelcash/voix37/Video";
import { LC37_DURATION, LC37_FPS } from "./levelcash/voix37/timing";
import { LevelCashVoix38Video } from "./levelcash/voix38/Video";
import { LC38_DURATION, LC38_FPS } from "./levelcash/voix38/timing";
import { LevelCashVoix39Video } from "./levelcash/voix39/Video";
import { LC39_DURATION, LC39_FPS } from "./levelcash/voix39/timing";
import { LevelCashVoix40Video } from "./levelcash/voix40/Video";
import { LC40_DURATION, LC40_FPS } from "./levelcash/voix40/timing";
import { LevelCashVoix41Video } from "./levelcash/voix41/Video";
import { LC41_DURATION, LC41_FPS } from "./levelcash/voix41/timing";
import { LevelCashVoix42Video } from "./levelcash/voix42/Video";
import { LC42_DURATION, LC42_FPS } from "./levelcash/voix42/timing";
import { LevelCashVoix43Video } from "./levelcash/voix43/Video";
import { LC43_DURATION, LC43_FPS } from "./levelcash/voix43/timing";
import { LevelCashVoix44Video } from "./levelcash/voix44/Video";
import { LC44_DURATION, LC44_FPS } from "./levelcash/voix44/timing";
import { LevelCashVoix45Video } from "./levelcash/voix45/Video";
import { LC45_DURATION, LC45_FPS } from "./levelcash/voix45/timing";
import { LevelCashVoix46Video } from "./levelcash/voix46/Video";
import { LC46_DURATION, LC46_FPS } from "./levelcash/voix46/timing";
import { LevelCashVoix47Video } from "./levelcash/voix47/Video";
import { LC47_DURATION, LC47_FPS } from "./levelcash/voix47/timing";
import { LevelCashVoix45BVideo } from "./levelcash/voix45b/Video";
import { LC45B_DURATION, LC45B_FPS } from "./levelcash/voix45b/timing";
import { LevelCashVoix66Video } from "./levelcash/voix66/Video";
import { LC66_DURATION, LC66_FPS } from "./levelcash/voix66/timing";
import { LevelCashVoix48Video } from "./levelcash/voix48/Video";
import { LC48_DURATION, LC48_FPS } from "./levelcash/voix48/timing";
import { LevelCashVoix49Video } from "./levelcash/voix49/Video";
import { LC49_DURATION, LC49_FPS } from "./levelcash/voix49/timing";
import { LevelCashVoix50Video } from "./levelcash/voix50/Video";
import { LC50_DURATION, LC50_FPS } from "./levelcash/voix50/timing";
import { LevelCashVoix51Video } from "./levelcash/voix51/Video";
import { LC51_DURATION, LC51_FPS } from "./levelcash/voix51/timing";
import { LevelCashVoix52Video } from "./levelcash/voix52/Video";
import { LC52_DURATION, LC52_FPS } from "./levelcash/voix52/timing";
import { LevelCashVoix53Video } from "./levelcash/voix53/Video";
import { LC53_DURATION, LC53_FPS } from "./levelcash/voix53/timing";
import { LevelCashVoix54Video } from "./levelcash/voix54/Video";
import { LC54_DURATION, LC54_FPS } from "./levelcash/voix54/timing";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TikTok"
      component={TikTokVideo}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCash"
      component={LevelCashVideo}
      durationInFrames={LC_DURATION}
      fps={LC_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix3"
      component={LevelCashVoix3Video}
      durationInFrames={LC3_DURATION}
      fps={LC3_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix4"
      component={LevelCashVoix4Video}
      durationInFrames={LC4_DURATION}
      fps={LC4_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix5"
      component={LevelCashVoix5Video}
      durationInFrames={LC5_DURATION}
      fps={LC5_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix6"
      component={LevelCashVoix6Video}
      durationInFrames={LC6_DURATION}
      fps={LC6_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix7"
      component={LevelCashVoix7Video}
      durationInFrames={LC7_DURATION}
      fps={LC7_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix8"
      component={LevelCashVoix8Video}
      durationInFrames={LC8_DURATION}
      fps={LC8_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix9"
      component={LevelCashVoix9Video}
      durationInFrames={LC9_DURATION}
      fps={LC9_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix10"
      component={LevelCashVoix10Video}
      durationInFrames={LC10_DURATION}
      fps={LC10_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix11"
      component={LevelCashVoix11Video}
      durationInFrames={LC11_DURATION}
      fps={LC11_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix12"
      component={LevelCashVoix12Video}
      durationInFrames={LC12_DURATION}
      fps={LC12_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix13"
      component={LevelCashVoix13Video}
      durationInFrames={LC13_DURATION}
      fps={LC13_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix14"
      component={LevelCashVoix14Video}
      durationInFrames={LC14_DURATION}
      fps={LC14_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix15"
      component={LevelCashVoix15Video}
      durationInFrames={LC15_DURATION}
      fps={LC15_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix16"
      component={LevelCashVoix16Video}
      durationInFrames={LC16_DURATION}
      fps={LC16_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix17"
      component={LevelCashVoix17Video}
      durationInFrames={LC17_DURATION}
      fps={LC17_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix18"
      component={LevelCashVoix18Video}
      durationInFrames={LC18_DURATION}
      fps={LC18_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix19"
      component={LevelCashVoix19Video}
      durationInFrames={LC19_DURATION}
      fps={LC19_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix20"
      component={LevelCashVoix20Video}
      durationInFrames={LC20_DURATION}
      fps={LC20_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix21"
      component={LevelCashVoix21Video}
      durationInFrames={LC21_DURATION}
      fps={LC21_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix22"
      component={LevelCashVoix22Video}
      durationInFrames={LC22_DURATION}
      fps={LC22_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix23"
      component={LevelCashVoix23Video}
      durationInFrames={LC23_DURATION}
      fps={LC23_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix24"
      component={LevelCashVoix24Video}
      durationInFrames={LC24_DURATION}
      fps={LC24_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix25"
      component={LevelCashVoix25Video}
      durationInFrames={LC25_DURATION}
      fps={LC25_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix26"
      component={LevelCashVoix26Video}
      durationInFrames={LC26_DURATION}
      fps={LC26_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix27"
      component={LevelCashVoix27Video}
      durationInFrames={LC27_DURATION}
      fps={LC27_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix28"
      component={LevelCashVoix28Video}
      durationInFrames={LC28_DURATION}
      fps={LC28_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix29"
      component={LevelCashVoix29Video}
      durationInFrames={LC29_DURATION}
      fps={LC29_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix30"
      component={LevelCashVoix30Video}
      durationInFrames={LC30_DURATION}
      fps={LC30_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix31"
      component={LevelCashVoix31Video}
      durationInFrames={LC31_DURATION}
      fps={LC31_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix32"
      component={LevelCashVoix32Video}
      durationInFrames={LC32_DURATION}
      fps={LC32_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix33"
      component={LevelCashVoix33Video}
      durationInFrames={LC33_DURATION}
      fps={LC33_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix34"
      component={LevelCashVoix34Video}
      durationInFrames={LC34_DURATION}
      fps={LC34_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix35"
      component={LevelCashVoix35Video}
      durationInFrames={LC35_DURATION}
      fps={LC35_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix36"
      component={LevelCashVoix36Video}
      durationInFrames={LC36_DURATION}
      fps={LC36_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix37"
      component={LevelCashVoix37Video}
      durationInFrames={LC37_DURATION}
      fps={LC37_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix38"
      component={LevelCashVoix38Video}
      durationInFrames={LC38_DURATION}
      fps={LC38_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix39"
      component={LevelCashVoix39Video}
      durationInFrames={LC39_DURATION}
      fps={LC39_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix40"
      component={LevelCashVoix40Video}
      durationInFrames={LC40_DURATION}
      fps={LC40_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix41"
      component={LevelCashVoix41Video}
      durationInFrames={LC41_DURATION}
      fps={LC41_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix42"
      component={LevelCashVoix42Video}
      durationInFrames={LC42_DURATION}
      fps={LC42_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix43"
      component={LevelCashVoix43Video}
      durationInFrames={LC43_DURATION}
      fps={LC43_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix44"
      component={LevelCashVoix44Video}
      durationInFrames={LC44_DURATION}
      fps={LC44_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix45"
      component={LevelCashVoix45Video}
      durationInFrames={LC45_DURATION}
      fps={LC45_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix46"
      component={LevelCashVoix46Video}
      durationInFrames={LC46_DURATION}
      fps={LC46_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix47"
      component={LevelCashVoix47Video}
      durationInFrames={LC47_DURATION}
      fps={LC47_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix45B"
      component={LevelCashVoix45BVideo}
      durationInFrames={LC45B_DURATION}
      fps={LC45B_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix66"
      component={LevelCashVoix66Video}
      durationInFrames={LC66_DURATION}
      fps={LC66_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix48"
      component={LevelCashVoix48Video}
      durationInFrames={LC48_DURATION}
      fps={LC48_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix49"
      component={LevelCashVoix49Video}
      durationInFrames={LC49_DURATION}
      fps={LC49_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix50"
      component={LevelCashVoix50Video}
      durationInFrames={LC50_DURATION}
      fps={LC50_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix51"
      component={LevelCashVoix51Video}
      durationInFrames={LC51_DURATION}
      fps={LC51_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix52"
      component={LevelCashVoix52Video}
      durationInFrames={LC52_DURATION}
      fps={LC52_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix53"
      component={LevelCashVoix53Video}
      durationInFrames={LC53_DURATION}
      fps={LC53_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix54"
      component={LevelCashVoix54Video}
      durationInFrames={LC54_DURATION}
      fps={LC54_FPS}
      width={1080}
      height={1920}
    />
  </>
);
