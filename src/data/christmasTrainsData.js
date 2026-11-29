// Jonah's USA Christmas Trains Atlas Dataset — All 50 States & 71 Real Holiday Trains!
import caNilesImg from '../assets/trains/ca_niles.jpg'
import caSacramentoImg from '../assets/trains/ca_sacramento.jpg'
import caRoaringcampImg from '../assets/trains/ca_roaringcamp.jpg'
import caSkunkImg from '../assets/trains/ca_skunk.jpg'
import caRailtownImg from '../assets/trains/ca_railtown.jpg'
import caNapaImg from '../assets/trains/ca_napa.jpg'
import alHeartofdixieImg from '../assets/trains/al_heartofdixie.jpg'
import akAlaskaImg from '../assets/trains/ak_alaska.jpg'
import azGrandcanyonImg from '../assets/trains/az_grandcanyon.jpg'
import azVerdeImg from '../assets/trains/az_verde.jpg'
import arAmImg from '../assets/trains/ar_am.jpg'
import coDurangoImg from '../assets/trains/co_durango.jpg'
import coRoyalgorgeImg from '../assets/trains/co_royalgorge.jpg'
import coGeorgetownImg from '../assets/trains/co_georgetown.jpg'
import ctEssexImg from '../assets/trains/ct_essex.jpg'
import deWilmingtonImg from '../assets/trains/de_wilmington.jpg'
import flMuseumImg from '../assets/trains/fl_museum.jpg'
import gaBlueridgeImg from '../assets/trains/ga_blueridge.jpg'
import hiOahuImg from '../assets/trains/hi_oahu.jpg'
import idWallaceImg from '../assets/trains/id_wallace.jpg'
import ilIrmImg from '../assets/trains/il_irm.jpg'
import ilCtaImg from '../assets/trains/il_cta.jpg'
import inFrenchlickImg from '../assets/trains/in_frenchlick.jpg'
import iaBooneImg from '../assets/trains/ia_boone.jpg'
import ksAbileneImg from '../assets/trains/ks_abilene.jpg'
import kyCsxImg from '../assets/trains/ky_csx.jpg'
import laNolaImg from '../assets/trains/la_nola.jpg'
import meNarrowgaugeImg from '../assets/trains/me_narrowgauge.jpg'
import mdWmsrImg from '../assets/trains/md_wmsr.jpg'
import maCapecodImg from '../assets/trains/ma_capecod.jpg'
import miPm1225Img from '../assets/trains/mi_pm1225.jpg'
import miGreenfieldImg from '../assets/trains/mi_greenfield.jpg'
import mnNorthshoreImg from '../assets/trains/mn_northshore.jpg'
import msGulfportImg from '../assets/trains/ms_gulfport.jpg'
import moStlouisImg from '../assets/trains/mo_stlouis.jpg'
import moBransonImg from '../assets/trains/mo_branson.jpg'
import mtChewchooImg from '../assets/trains/mt_chewchoo.jpg'
import neStuhrImg from '../assets/trains/ne_stuhr.jpg'
import nvVtImg from '../assets/trains/nv_vt.jpg'
import nvNnryImg from '../assets/trains/nv_nnry.jpg'
import nhConwayImg from '../assets/trains/nh_conway.jpg'
import nhGraniteImg from '../assets/trains/nh_granite.jpg'
import njBrwImg from '../assets/trains/nj_brw.jpg'
import nmCumbresImg from '../assets/trains/nm_cumbres.jpg'
import nyAdirondackImg from '../assets/trains/ny_adirondack.jpg'
import nyCatskillImg from '../assets/trains/ny_catskill.jpg'
import ncGsmrImg from '../assets/trains/nc_gsmr.jpg'
import ndCpkcImg from '../assets/trains/nd_cpkc.jpg'
import ohCuyahogaImg from '../assets/trains/oh_cuyahoga.jpg'
import ohLebanonImg from '../assets/trains/oh_lebanon.jpg'
import okOkcImg from '../assets/trains/ok_okc.jpg'
import orPortlandImg from '../assets/trains/or_portland.jpg'
import orMthoodImg from '../assets/trains/or_mthood.jpg'
import paStrasburgImg from '../assets/trains/pa_strasburg.jpg'
import paColebrookdaleImg from '../assets/trains/pa_colebrookdale.jpg'
import paNewhopeImg from '../assets/trains/pa_newhope.jpg'
import riBlackstoneImg from '../assets/trains/ri_blackstone.jpg'
import scMuseumImg from '../assets/trains/sc_museum.jpg'
import sd1880Img from '../assets/trains/sd_1880.jpg'
import tnTvrmImg from '../assets/trains/tn_tvrm.jpg'
import txPalestineImg from '../assets/trains/tx_palestine.jpg'
import txGrapevineImg from '../assets/trains/tx_grapevine.jpg'
import utHeberImg from '../assets/trains/ut_heber.jpg'
import vtBurlingtonImg from '../assets/trains/vt_burlington.jpg'
import vaShenandoahImg from '../assets/trains/va_shenandoah.jpg'
import waMtrainierImg from '../assets/trains/wa_mtrainier.jpg'
import waChehalisImg from '../assets/trains/wa_chehalis.jpg'
import wvCassImg from '../assets/trains/wv_cass.jpg'
import wvPotomacImg from '../assets/trains/wv_potomac.jpg'
import wiNrmImg from '../assets/trains/wi_nrm.jpg'
import wyCheyenneImg from '../assets/trains/wy_cheyenne.jpg'

export const statesData = [
  {
    id: 'CA',
    stateName: 'California',
    capital: 'Sacramento',
    nickname: 'The Golden State',
    region: 'west',
    badgeEmoji: '🌉',
    trains: [
      {
        id: 'ca_niles',
        name: 'Niles Canyon Railway — Train of Lights',
        city: 'Fremont & Sunol, CA',
        type: '✨ Glowing Holiday Lights Antique Train',
        season: 'Mid-Nov – Dec 30',
        category: 'lights',
        highlights: ['✨ 1000s of Lights', '🚂 Antique Coaches', '☕ Hot Cocoa', '🎵 Holiday Music'],
        photoUrl: caNilesImg,
        funFacts: [
          'Every winter in Fremont and Sunol, volunteers cover antique railcars and open-air cars inside and out with thousands of glowing Christmas lights!',
          'The 13-mile round trip rolls right along Alameda Creek through scenic Niles Canyon—at dusk you watch the sunset, and on the ride back the whole train glows in the dark!',
          'You can even ride in the glass-roofed Santa Fe 505 Dome Car to look straight up at the canyon hills and starry night sky!',
          'This magical Bay Area tradition is run by the all-volunteer Pacific Locomotive Association to restore historic California steam and diesel trains!'
        ]
      },
      {
        id: 'ca_sacramento',
        name: 'California State Railroad Museum — The Polar Express',
        city: 'Sacramento, CA',
        type: '🎅 Official Licensed Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🧥 Pajama Night', '🔔 Silver Bell', '☕ Dancing Chefs'],
        photoUrl: caSacramentoImg,
        funFacts: [
          'Departing from historic Old Sacramento, this official Polar Express takes kids in cozy pajamas on a 1-hour trip to the North Pole!',
          'Dancing chefs serve hot chocolate and cookies while the classic Polar Express storybook is read aloud over the train speakers!',
          'When the train reaches the twinkling North Pole, Santa climbs aboard and hands every child the First Gift of Christmas—a shiny silver sleigh bell!',
          'Right before boarding, you can explore one of the biggest and coolest railroad museums in America full of giant vintage locomotives!'
        ]
      },
      {
        id: 'ca_roaringcamp',
        name: 'Roaring Camp — Holiday Lights Train',
        city: 'Santa Cruz & Felton, CA',
        type: '✨ Coastal Lights & Redwood Steam Train',
        season: 'Late Nov – Dec',
        category: 'lights',
        highlights: ['🌊 Boardwalk to Redwoods', '✨ Twinkling Cars', '🎅 Santa Visit', '🎶 Caroling'],
        photoUrl: caRoaringcampImg,
        funFacts: [
          'Vintage train cars decked out in thousands of colorful lights roll straight down the streets of Santa Cruz starting near the Beach Boardwalk!',
          'Up in the redwood forest at Felton, Roaring Camp also runs historic 1880s narrow-gauge steam locomotives through towering giant trees!',
          'Kids sip warm spiced cider, sing Christmas carols together, and wave to Santa while glowing lights reflect off the coastal night sky!',
          'People standing along the streets of Santa Cruz come outside every evening just to wave at this sparkling holiday train passing by!'
        ]
      },
      {
        id: 'ca_skunk',
        name: 'Skunk Train — Magical Christmas Train',
        city: 'Fort Bragg, CA',
        type: '🎄 Giant Redwood Forest Santa Train',
        season: 'Late Nov – Dec',
        category: 'santa',
        highlights: ['🌲 Giant Redwoods', '🎅 Santa & Elves', '🍪 Cocoa & Cookies', '🚂 Historic 1885 Line'],
        photoUrl: caSkunkImg,
        funFacts: [
          'This famous Mendocino railroad got the silly nickname "Skunk Train" in 1925 because its old gas engines smelled strong—like a skunk—through the woods!',
          'During Christmas, the train puffs deep into ancient coastal redwood groves to a secret holiday camp where Santa greets every child!',
          'Families cozy up in heated historic coaches sipping hot cocoa, eating cookies, and listening to joyful holiday songs!',
          'The tracks cross dozens of wooden bridges and trestles over the Noyo River in Northern California!'
        ]
      },
      {
        id: 'ca_railtown',
        name: 'Railtown 1897 — The Polar Express',
        city: 'Jamestown, CA',
        type: '🚂 Movie-Star Steam Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎬 Movie-Star Steam', '🎅 Polar Express', '🔔 Silver Bell', '🏔️ Gold Country'],
        photoUrl: caRailtownImg,
        funFacts: [
          'Railtown 1897 is home to Sierra No. 3—the most famous "Movie Star Locomotive" in history, featured in Back to the Future Part III and over 100 films!',
          'At Christmastime, real vintage steam engines pull festive holiday trains through California Gold Country foothills!',
          'Riders dress in pajamas, sip cocoa, and listen to the story of the Polar Express while steam puffs into the crisp winter air!',
          'You can peek inside the historic 1897 wooden roundhouse where real mechanics keep century-old steam engines running!'
        ]
      },
      {
        id: 'ca_napa',
        name: 'Napa Valley Wine Train — Santa Train Jolly Journeys',
        city: 'Napa, CA',
        type: '✨ Festive Santa Express in Vintage Pullman Cars',
        season: 'Late Nov – Dec 23',
        category: 'santa',
        highlights: ['🎅 Santa & Elves', '🍪 Fresh Cookies', '✨ Decorated Cars', '🚂 1915 Pullman Cars'],
        photoUrl: caNapaImg,
        funFacts: [
          'Restored 1915 Pullman railcars shine with garlands, bows, and holiday lights as they glide through the rolling Napa Valley!',
          'Kids mail their wish lists straight to the North Pole right at the station and meet Santa and his jolly elves aboard the train!',
          'Passengers enjoy warm cocoa, freshly baked holiday cookies, festive games, and sing-alongs in cozy mahogany-paneled coaches!',
          'The train rolls past vineyards and hills at twilight under strings of twinkling golden Christmas lights!'
        ]
      }
    ]
  },
  {
    id: 'AL',
    stateName: 'Alabama',
    capital: 'Montgomery',
    nickname: 'Yellowhammer State',
    region: 'south',
    badgeEmoji: '🎄',
    trains: [
      {
        id: 'al_heartofdixie',
        name: 'Heart of Dixie Railroad — North Pole Express',
        city: 'Calera, AL',
        type: '🎅 Evening North Pole Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🎅 Santa & Mrs. Claus', '☕ Hot Chocolate', '🎄 North Pole Village', '🚂 Museum Railway'],
        photoUrl: alHeartofdixieImg,
        funFacts: [
          'Operating at Alabama\'s official railroad museum in Calera, this nighttime Christmas train journeys through dark pine woods to a glowing North Pole!',
          'Santa, Mrs. Claus, and cheerful elves walk through every heated vintage coach to say hello and pose for photos with kids!',
          'Riders sip hot chocolate, eat sweet holiday cookies, and listen to Christmas stories while twinkling lights appear outside the windows!',
          'Every child takes home a magical Christmas keepsake to remember their ride on the historic Shelby & Southern tracks!'
        ]
      }
    ]
  },
  {
    id: 'AK',
    stateName: 'Alaska',
    capital: 'Juneau',
    nickname: 'The Last Frontier',
    region: 'west',
    badgeEmoji: '❄️',
    trains: [
      {
        id: 'ak_alaska',
        name: 'Alaska Railroad — The Holiday Train',
        city: 'Anchorage, AK',
        type: '❄️ Real Arctic Snow & Moose-Spotting Train',
        season: 'December',
        category: 'mountain',
        highlights: ['❄️ Real Deep Snow', '🎅 Santa Onboard', '🫎 Spot Wild Moose', '🎩 Magic Shows'],
        photoUrl: akAlaskaImg,
        funFacts: [
          'This is one of the snowiest Christmas trains in the whole USA—rolling straight out of Anchorage through real Alaskan winter snowdrifts!',
          'While riding the two-hour round trip, kids keep their eyes glued to the windows hoping to spot wild moose and bald eagles in the snow!',
          'On board, Santa Claus visits every car along with magicians, festive crafts, and warm holiday treats!',
          'The Alaska Railroad is famous for its bright blue-and-gold locomotives that brave freezing Arctic temperatures all winter long!'
        ]
      }
    ]
  },
  {
    id: 'AZ',
    stateName: 'Arizona',
    capital: 'Phoenix',
    nickname: 'Grand Canyon State',
    region: 'mountain',
    badgeEmoji: '🏜️',
    trains: [
      {
        id: 'az_grandcanyon',
        name: 'Grand Canyon Railway — The Polar Express',
        city: 'Williams, AZ',
        type: '🎅 Famous Desert-to-North-Pole Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🔔 Silver Sleigh Bell', '☕ Hot Cocoa', '🌲 Starry Pines'],
        photoUrl: azGrandcanyonImg,
        funFacts: [
          'Leaving from Williams, Arizona on historic Route 66, this is one of the most famous Polar Express train rides in the entire United States!',
          'Families wear pajamas aboard restored vintage railcars for a 90-minute night journey through tall ponderosa pine forests to the "North Pole"!',
          'Dancing chefs serve steaming hot chocolate and chocolate-chip cookies while the Polar Express story plays on the train!',
          'Santa climbs aboard at the twinkling North Pole village to hand every child a real silver sleigh bell!'
        ]
      },
      {
        id: 'az_verde',
        name: 'Verde Canyon Railroad — Magical Christmas Journey',
        city: 'Clarkdale, AZ',
        type: '✨ Illuminated Canyon Lights & Santa Train',
        season: 'Late Nov – Dec',
        category: 'lights',
        highlights: ['🦅 Bald Eagle Canyon', '✨ Glowing Train Cars', '🎅 Santa\'s Workshop', '🕊️ Flurry of Eagles'],
        photoUrl: azVerdeImg,
        funFacts: [
          'Before boarding, kids walk through a miniature North Pole village at the Clarkdale depot packed with sparkling lights and Santa\'s workshop!',
          'The train rolls right into dramatic red-rock Verde Canyon where real bald eagles soar above the cliffs during winter!',
          'Each passenger car is wrapped in twinkling Christmas lights and holiday decorations that glow brightly against the canyon walls!',
          'A special helper named Flurry the Bald Eagle joins Santa to wave goodbye to families at the North Pole!'
        ]
      }
    ]
  },
  {
    id: 'AR',
    stateName: 'Arkansas',
    capital: 'Little Rock',
    nickname: 'The Natural State',
    region: 'south',
    badgeEmoji: '🌲',
    trains: [
      {
        id: 'ar_am',
        name: 'Arkansas & Missouri Railroad — Holiday Express',
        city: 'Springdale, AR',
        type: '🎄 Ozark Mountains Pajama Santa Train',
        season: 'December',
        category: 'santa',
        highlights: ['🧥 Pajama Ride', '🎅 Santa & Elves', '🍪 Cocoa & Cookies', '🏔️ Ozark Hills'],
        photoUrl: arAmImg,
        funFacts: [
          'Pulled by classic vintage Alco diesel locomotives, this festive Ozark Mountain pajama train departs from Springdale in Northwest Arkansas!',
          'Kids hop aboard in their coziest Christmas pajamas for a cheerful 1-hour trip through the wooded hills!',
          'Santa Claus and his elves stroll through the beautifully decorated passenger cars sharing stories, cookies, and warm cocoa!',
          'The Arkansas & Missouri Railroad is famous for lovingly restoring 1950s historic railcars with gleaming polished exteriors!'
        ]
      }
    ]
  },
  {
    id: 'CO',
    stateName: 'Colorado',
    capital: 'Denver',
    nickname: 'Centennial State',
    region: 'mountain',
    badgeEmoji: '🏔️',
    trains: [
      {
        id: 'co_durango',
        name: 'Durango & Silverton — The Polar Express',
        city: 'Durango, CO',
        type: '🚂 Snowy Rocky Mountain Steam Polar Express',
        season: 'Nov – Jan',
        category: 'polar_express',
        highlights: ['🚂 Real Coal Steam', '❄️ Snowy Rockies', '🎅 Official Polar Express', '🔔 Silver Bell'],
        photoUrl: coDurangoImg,
        funFacts: [
          'Real 100-year-old narrow-gauge steam locomotives puff huge white clouds into the freezing Rocky Mountain night air in Durango!',
          'This iconic Colorado train has been rolling through snowy mountain valleys since 1882—making it feel just like the Polar Express movie!',
          'Chefs serve hot cocoa and treats while kids watch out the frosted windows for the glowing North Pole village in the pines!',
          'Santa hops on board to hand out gleaming silver bells before the steam whistle echoes back down the snowy valley!'
        ]
      },
      {
        id: 'co_royalgorge',
        name: 'Royal Gorge Route — Santa Express Train',
        city: 'Cañon City, CO',
        type: '✨ Dramatic 1,000-Foot Canyon Santa Train',
        season: 'Nov – Dec',
        category: 'mountain',
        highlights: ['🏔️ 1,000-Ft Gorge', '🎅 Santa Visits', '☕ Hot Cocoa', '✨ Vista Dome Cars'],
        photoUrl: coRoyalgorgeImg,
        funFacts: [
          'The Santa Express chugs right along the Arkansas River at the bottom of the Royal Gorge, with granite cliffs towering 1,000 feet straight up!',
          'You can ride in glass-ceiling Vista Dome cars completely decorated with sparkling garlands, wreaths, and golden holiday lights!',
          'Kids wear pajamas, drink hot cocoa, eat fresh cookies, and receive a special Christmas bell right from Santa himself!',
          'As the train winds deep into the canyon, you pass right underneath the famous Royal Gorge Suspension Bridge far overhead!'
        ]
      },
      {
        id: 'co_georgetown',
        name: 'Georgetown Loop — Santa\'s Rocky Mountain Adventure',
        city: 'Georgetown, CO',
        type: '🚂 High-Altitude Trestle Steam Christmas Train',
        season: 'Nov – Jan',
        category: 'steam',
        highlights: ['🌉 100-Ft High Trestle', '❄️ Mountain Snow', '🎅 Santa & Helpers', '🚂 Narrow-Gauge Steam'],
        photoUrl: coGeorgetownImg,
        funFacts: [
          'Sitting high up in the Rockies at over 8,500 feet elevation, this historic steam train crosses the soaring 100-foot-high Devil\'s Gate High Bridge!',
          'During the holidays, the forested canyon twinkles with over 300,000 glowing Christmas lights sparkling on the snow!',
          'Santa Claus and his holiday helpers greet kids inside warm enclosed coaches and hand out candy canes and festive gifts!',
          'The track actually loops right over itself in a giant spiral to help the tough little steam engine climb the steep mountain!'
        ]
      }
    ]
  },
  {
    id: 'CT',
    stateName: 'Connecticut',
    capital: 'Hartford',
    nickname: 'Constitution State',
    region: 'northeast',
    badgeEmoji: '🔔',
    trains: [
      {
        id: 'ct_essex',
        name: 'Essex Steam Train — North Pole Express',
        city: 'Essex, CT',
        type: '🚂 Musical New England Steam Holiday Train',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🚂 Historic Steam', '🎶 Live Sing-Along', '🎅 Santa & Mrs. Claus', '🧥 Pajama Ride'],
        photoUrl: ctEssexImg,
        funFacts: [
          'Every holiday season, the historic Essex Steam Train turns each vintage railcar into a musical winter stage rolling up the Connecticut River Valley!',
          'Singing elves lead Christmas carols and hand out hot cocoa and sugar cookies while the steam whistle echoes through the frosty woods!',
          'Santa and Mrs. Claus visit every single child right at their seat and give out a special holiday gift!',
          'The historic Valley Railroad station in Essex dates back to 1892 and glows like a real New England Christmas card!'
        ]
      }
    ]
  },
  {
    id: 'DE',
    stateName: 'Delaware',
    capital: 'Dover',
    nickname: 'The First State',
    region: 'northeast',
    badgeEmoji: '🚂',
    trains: [
      {
        id: 'de_wilmington',
        name: 'Wilmington & Western — Santa Claus Express',
        city: 'Wilmington, DE',
        type: '✨ Holiday Lights & Santa Steam Train',
        season: 'Nov – Dec',
        category: 'lights',
        highlights: ['✨ Holiday Lights Express', '🎅 Santa Rides Along', '🚂 1872 Railroad', '🍫 Festive Treats'],
        photoUrl: deWilmingtonImg,
        funFacts: [
          'Rolling through the snowy Red Clay Valley since 1872, this historic railroad hosts BOTH daytime Santa Claus Express rides and nighttime Holiday Lights Express rides!',
          'Neighbors who live along the tracks decorate their backyards and houses with dazzling light displays just for the kids on the train!',
          'Santa walks through the cozy heated 1920s coaches greeting children and handing out chocolate treats!',
          'The railroad runs out of historic Greenbank Station, featuring lovingly restored antique steam and doodlebug engines!'
        ]
      }
    ]
  },
  {
    id: 'FL',
    stateName: 'Florida',
    capital: 'Tallahassee',
    nickname: 'Sunshine State',
    region: 'south',
    badgeEmoji: '🌴',
    trains: [
      {
        id: 'fl_museum',
        name: 'Florida Railroad Museum — North Pole Express',
        city: 'Parrish, FL',
        type: '🌴 Tropical Palm-Tree North Pole Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🌴 Palm Tree North Pole', '🎅 Santa Visit', '🔥 Campfire & Cocoa', '🎶 Live Music'],
        photoUrl: flMuseumImg,
        funFacts: [
          'Who says you need snow for a Christmas train? In Parrish, Florida, the North Pole Express glides past twinkling palm trees under starry skies!',
          'The train stops right at a glowing "North Pole" station where Santa Claus greets kids with campfires, live music, and holiday games!',
          'Families enjoy hot chocolate, cookies, and festive shows before riding the vintage railcars back under the lights!',
          'Kids can even climb up and explore historic locomotives at the Florida Railroad Museum!'
        ]
      }
    ]
  },
  {
    id: 'GA',
    stateName: 'Georgia',
    capital: 'Atlanta',
    nickname: 'Peach State',
    region: 'south',
    badgeEmoji: '🍑',
    trains: [
      {
        id: 'ga_blueridge',
        name: 'Blue Ridge Scenic Railway — Holiday Express',
        city: 'Blue Ridge, GA',
        type: '🎄 Appalachian Mountain River Holiday Train',
        season: 'Late Nov – Dec',
        category: 'santa',
        highlights: ['🏔️ Blue Ridge Mountains', '📖 Night Before Christmas', '☕ Hot Chocolate', '🔔 Jingle Bell'],
        photoUrl: gaBlueridgeImg,
        funFacts: [
          'Departing from the charming mountain depot in Blue Ridge, Georgia, this festive train winds right beside the sparkling Toccoa River!',
          'Families listen to a cozy reading of "\'Twas the Night Before Christmas," sing carols, and sip hot cocoa along the 1-hour ride!',
          'Every child receives a jingle bell, a candy cane, and a cheerful visit with Santa Claus right on the train!',
          'The vintage 1905 depot sits right in the heart of the Appalachian foothills decked out in glowing holiday garlands!'
        ]
      }
    ]
  },
  {
    id: 'HI',
    stateName: 'Hawaii',
    capital: 'Honolulu',
    nickname: 'Aloha State',
    region: 'west',
    badgeEmoji: '🌺',
    trains: [
      {
        id: 'hi_oahu',
        name: 'Hawaiian Railway Society — The Holiday Express',
        city: 'Ewa Beach, Oahu, HI',
        type: '🌺 Island Ocean-Breeze Christmas Lights Train',
        season: 'December',
        category: 'lights',
        highlights: ['🌺 Oahu Island Train', '✨ Glowing Coaches', '🎅 Island Santa', '🌊 Pacific Sunset'],
        photoUrl: hiOahuImg,
        funFacts: [
          'Hawaii\'s ONLY historic operating railroad runs a magical nighttime Christmas train along the island of Oahu!',
          'Historic narrow-gauge open-air and parlor cars are wrapped in hundreds of colorful Christmas lights twinkling under tropical stars!',
          'Families wear holiday pajamas and enjoy festive island Christmas music during the 90-minute evening ride!',
          'At the Ewa station, Santa stops by in holiday spirit to greet kids on the historic Oahu Railway tracks!'
        ]
      }
    ]
  },
  {
    id: 'ID',
    stateName: 'Idaho',
    capital: 'Boise',
    nickname: 'Gem State',
    region: 'mountain',
    badgeEmoji: '💎',
    trains: [
      {
        id: 'id_wallace',
        name: 'Northern Pacific Depot & Boise Holiday Railway',
        city: 'Wallace & Boise, ID',
        type: '🎄 Historic Mountain Depot & Holiday Model Trains',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🏛️ 1901 Chateau Depot', '🚂 Holiday Model Trains', '❄️ Snowy Panhandle', '📜 Rail Heritage'],
        photoUrl: idWallaceImg,
        funFacts: [
          'While Idaho\'s famous Thunder Mountain Line retired its tracks in 2016, Idaho\'s railroad holiday spirit shines bright at historic depots and museums!',
          'In snowy Wallace, the gorgeous 1901 chateau-style Northern Pacific Depot Museum celebrates mountain railroad history right in the Rockies!',
          'In Boise, kids flock every Saturday from Thanksgiving to Christmas to watch miniature Christmas trains zoom through snowy villages at the Old Boise Model Railroad Club!',
          'And many Idaho families also hop right across the border to ride Oregon\'s Sumpter Valley Christmas Steam Train or Utah\'s North Pole Express!'
        ]
      }
    ]
  },
  {
    id: 'IL',
    stateName: 'Illinois',
    capital: 'Springfield',
    nickname: 'Prairie State',
    region: 'midwest',
    badgeEmoji: '🌆',
    trains: [
      {
        id: 'il_irm',
        name: 'Illinois Railway Museum — Happy Holiday Railway',
        city: 'Union, IL',
        type: '🚃 America\'s Biggest Rail Museum Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🏛️ Largest Rail Museum', '🚃 Heated Electric Train', '🎅 Santa Treats', '✨ Glowing Barn'],
        photoUrl: ilIrmImg,
        funFacts: [
          'The Illinois Railway Museum is the LARGEST railroad museum in all of America—with over 450 historic trains, streetcars, and giant steam engines!',
          'On the Happy Holiday Railway, families ride heated vintage electric trains through snowy Illinois prairie countryside to meet Santa!',
          'Inside the museum\'s massive display barns, historic locomotives sit decorated with wreaths, lights, and festive holiday trees!',
          'Every child gets a sweet treat from Santa and can explore real antique cabs, cabooses, and gleaming streamliners!'
        ]
      },
      {
        id: 'il_cta',
        name: 'CTA Holiday Train — Santa\'s Flying Sleigh Car',
        city: 'Chicago, IL',
        type: '✨ World-Famous Glowing City Sleigh Train',
        season: 'Late Nov – Dec',
        category: 'lights',
        highlights: ['🛷 Open-Air Santa Sleigh', '✨ 1000s of LEDs', '🍬 Candy Cane Elves', '🌆 Chicago "L" Tracks'],
        photoUrl: ilCtaImg,
        funFacts: [
          'This is the coolest city train in America! Right in the middle of a real Chicago "L" subway train sits an open-air flatbed car carrying Santa on his glowing sleigh!',
          'Even in freezing Chicago snow, Santa waves to crowds from his bright sleigh while real reindeer statues and glowing Christmas trees ride beside him!',
          'The train is wrapped in thousands of twinkling LED lights, smells like peppermint candy canes, and plays holiday music at every station!',
          'Running since 1992, the CTA Holiday Train also delivers thousands of holiday food baskets to families across Chicago!'
        ]
      }
    ]
  },
  {
    id: 'IN',
    stateName: 'Indiana',
    capital: 'Indianapolis',
    nickname: 'Hoosier State',
    region: 'midwest',
    badgeEmoji: '🏁',
    trains: [
      {
        id: 'in_frenchlick',
        name: 'French Lick Scenic Railway — The Polar Express',
        city: 'French Lick, IN',
        type: '🎅 Hoosier Forest Official Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🎫 Golden Ticket Punch', '☕ Hot Chocolate', '🌲 Hoosier Forest'],
        photoUrl: inFrenchlickImg,
        funFacts: [
          'Rolling through the Hoosier National Forest in southern Indiana, this official Polar Express brings the beloved Christmas book to life!',
          'Conductors punch every child\'s shiny Golden Ticket just like in the movie before dancing chefs serve hot cocoa and cookies!',
          'Kids wear pajamas and peer through the dark forest windows until the sparkling lights of the North Pole appear ahead!',
          'Santa climbs aboard to greet every child personally and hand out the First Gift of Christmas—a silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'IA',
    stateName: 'Iowa',
    capital: 'Des Moines',
    nickname: 'Hawkeye State',
    region: 'midwest',
    badgeEmoji: '🌽',
    trains: [
      {
        id: 'ia_boone',
        name: 'Boone & Scenic Valley Railroad — Santa Express',
        city: 'Boone, IA',
        type: '🚂 High-Bridge Valley Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🌉 156-Ft High Bridge', '🎅 Santa & Elves', '☕ Hot Cocoa', '🚂 Vintage Coaches'],
        photoUrl: iaBooneImg,
        funFacts: [
          'This cheerful Iowa Christmas train rolls across the breathtaking 156-foot-tall Bass Point Creek High Bridge high above the Des Moines River Valley!',
          'Kids ride in cozy 1920s passenger coaches decorated with holly, bows, and shimmering Christmas lights!',
          'Santa Claus and his elves stroll through the cars collecting wish lists and giving out treats to every child!',
          'The Boone & Scenic Valley Railroad also runs historic steam engines and vintage electric trolleys at its railroad museum!'
        ]
      }
    ]
  },
  {
    id: 'KS',
    stateName: 'Kansas',
    capital: 'Topeka',
    nickname: 'Sunflower State',
    region: 'midwest',
    badgeEmoji: '🌻',
    trains: [
      {
        id: 'ks_abilene',
        name: 'Abilene & Smoky Valley — Cowtown Santa Express',
        city: 'Abilene, KS',
        type: '🚂 Historic 1887 Depot Prairie Santa Train',
        season: 'December',
        category: 'santa',
        highlights: ['🏛️ 1887 Rock Island Depot', '🎅 Ride With Santa', '🚂 Prairie Steam Line', '🍪 Holiday Treats'],
        photoUrl: ksAbileneImg,
        funFacts: [
          'Passengers board at the historic 1887 Rock Island Depot in Abilene, Kansas—a real Old West railroad town!',
          'The festive 1-hour holiday train chugs across the Smoky Hill River valley in heated vintage railcars decorated for Christmas!',
          'Santa Claus rides right along with families, visiting every seat to hear Christmas wishes and take photos!',
          'This heritage line is also home to the restored 1919 Santa Fe 3415 steam locomotive!'
        ]
      }
    ]
  },
  {
    id: 'KY',
    stateName: 'Kentucky',
    capital: 'Frankfort',
    nickname: 'Bluegrass State',
    region: 'south',
    badgeEmoji: '🎁',
    trains: [
      {
        id: 'ky_csx',
        name: 'CSX Santa Train — Appalachian Holiday Tradition',
        city: 'Shelby & Elkhorn City, KY',
        type: '🎁 Legendary Gift-Giving Santa Train Since 1943',
        season: 'Late November',
        category: 'santa',
        highlights: ['🎁 15 Tons of Gifts', '🎅 Santa on Back Car', '📜 Running Since 1943', '🏔️ 110-Mile Route'],
        photoUrl: kyCsxImg,
        funFacts: [
          'Running continuously since 1943, the CSX Santa Train is one of the oldest and most heartwarming Christmas train traditions in America!',
          'Santa rides on the open rear platform of the brightly decorated train, tossing over 15 tons of toys, gifts, and candy to cheering kids along 110 miles of mountain tracks!',
          'Starting in Shelby, Kentucky and winding through Virginia into Kingsport, Tennessee, families line the tracks in snow and sunshine just to wave!',
          'Country music stars and volunteers join Santa every year to make sure Appalachian mountain towns have a magical Christmas!'
        ]
      }
    ]
  },
  {
    id: 'LA',
    stateName: 'Louisiana',
    capital: 'Baton Rouge',
    nickname: 'Pelican State',
    region: 'south',
    badgeEmoji: '🎷',
    trains: [
      {
        id: 'la_nola',
        name: 'New Orleans — The Polar Express Train Ride',
        city: 'New Orleans, LA',
        type: '🎅 Jazz-City Official Polar Express',
        season: 'December',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🧥 Pajama Night', '☕ Hot Chocolate', '🔔 Silver Bell'],
        photoUrl: laNolaImg,
        funFacts: [
          'Departing from New Orleans Union Passenger Terminal, this official Polar Express brings snowy North Pole magic to sunny Louisiana!',
          'Kids hop aboard in cozy holiday pajamas as the movie soundtrack fills the decorated railcars with Christmas cheer!',
          'Dancing chefs serve hot chocolate and cookies while reading Chris Van Allsburg\'s classic storybook aloud!',
          'Santa visits every child on the train and presents each rider with their very own shiny silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'ME',
    stateName: 'Maine',
    capital: 'Augusta',
    nickname: 'Pine Tree State',
    region: 'northeast',
    badgeEmoji: '🌲',
    trains: [
      {
        id: 'me_narrowgauge',
        name: 'Maine Narrow Gauge — The Polar Express',
        city: 'Portland, ME',
        type: '🚂 Two-Foot-Gauge Coastal Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🚂 Rare 2-Foot Gauge', '🌊 Casco Bay Coast', '🎅 Official Polar Express', '🔔 Silver Bell'],
        photoUrl: meNarrowgaugeImg,
        funFacts: [
          'Maine is famous for its super-cute "two-foot narrow gauge" railroads—tracks only 24 inches wide, half the width of regular railroads!',
          'During Christmas, this historic Portland waterfront train transforms into an official Polar Express chugging right along snowy Casco Bay!',
          'Chefs serve steaming cocoa and cookies while kids sing carols and watch the glittering lights of the North Pole!',
          'Santa climbs aboard to deliver silver bells, and every ticket helps preserve Maine\'s century-old narrow-gauge museum trains!'
        ]
      }
    ]
  },
  {
    id: 'MD',
    stateName: 'Maryland',
    capital: 'Annapolis',
    nickname: 'Old Line State',
    region: 'northeast',
    badgeEmoji: '🦀',
    trains: [
      {
        id: 'md_wmsr',
        name: 'Western Maryland Scenic — The Polar Express',
        city: 'Cumberland, MD',
        type: '🚂 Giant Mountain Mallet Steam Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🚂 Giant 1309 Steam', '🏔️ Allegheny Mountains', '🎅 Official Polar Express', '☕ Hot Cocoa'],
        photoUrl: mdWmsrImg,
        funFacts: [
          'Western Maryland Scenic Railroad is home to Engine 1309—the LARGEST operating compound mallet steam locomotive in the entire world!',
          'Departing from historic Cumberland station, this Polar Express climbs into the frosty Allegheny Mountains to reach the North Pole!',
          'Singing chefs serve hot chocolate and cookies while conductors punch golden tickets for pajama-clad kids!',
          'Santa boards at the glowing North Pole village to hand every child a real silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'MA',
    stateName: 'Massachusetts',
    capital: 'Boston',
    nickname: 'Bay State',
    region: 'northeast',
    badgeEmoji: '⚓',
    trains: [
      {
        id: 'ma_capecod',
        name: 'Cape Cod Central Railroad — The Polar Express',
        city: 'Buzzards Bay, MA',
        type: '🎅 Coastal Cape Cod Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🌊 Cape Cod Canal', '🎅 Official Polar Express', '☕ Hot Cocoa & Cookies', '🔔 Silver Bell'],
        photoUrl: maCapecodImg,
        funFacts: [
          'Rolling out of Buzzards Bay along the scenic Cape Cod Canal, this beloved New England Polar Express delights thousands of families every winter!',
          'Passengers settle into decorated vintage passenger cars wearing pajamas while dancing chefs serve hot cocoa and Lorna Doone cookies!',
          'The train makes a magical stop at the twinkling North Pole where Santa hops aboard to greet every single child!',
          'Each child gets the First Gift of Christmas—a gleaming silver bell that only rings for those who truly believe!'
        ]
      }
    ]
  },
  {
    id: 'MI',
    stateName: 'Michigan',
    capital: 'Lansing',
    nickname: 'Great Lakes State',
    region: 'midwest',
    badgeEmoji: '⭐',
    trains: [
      {
        id: 'mi_pm1225',
        name: 'Pere Marquette 1225 — North Pole Express',
        city: 'Owosso, MI',
        type: '⭐ THE Real Polar Express Steam Locomotive!',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['⭐ Real Movie Inspiration!', '🚂 400-Ton Steam Giant', '❄️ Snowy Michigan', '🎅 Village of Ashley'],
        photoUrl: miPm1225Img,
        funFacts: [
          'FUN FACT ALERT! Pere Marquette 1225 is the ACTUAL real-life steam locomotive whose blueprints and chugging steam sounds were used to create The Polar Express movie!',
          'Look at its number—1-2-2-5—that stands for 12/25, Christmas Day!! Built in 1941, this 400-ton giant is a true Christmas legend!',
          'Every winter, it pulls the North Pole Express from Owosso to the festive Village of Ashley, glowing with lights and billowing huge plumes of steam!',
          'Kids ride in warm vintage coaches with hot cocoa and holiday music to visit Santa, reindeer, and festive carnival rides!'
        ]
      },
      {
        id: 'mi_greenfield',
        name: 'Greenfield Village — Holiday Nights Steam Train',
        city: 'Dearborn, MI',
        type: '🚂 Lantern-Lit Historic Village Steam Train',
        season: 'December',
        category: 'steam',
        highlights: ['🏮 Lantern-Lit Village', '🚂 1870s Steam Engine', '🎆 Fireworks & Carols', '❄️ Winter Wonderland'],
        photoUrl: miGreenfieldImg,
        funFacts: [
          'At Greenfield Village in Dearborn, an authentic 19th-century steam locomotive chugs around a snowy historic village glowing with thousands of lanterns!',
          'Thomas Edison\'s real workshop and the Wright Brothers\' bicycle shop stand right beside the tracks decorated in old-fashioned evergreens!',
          'Families sip hot cocoa, watch ice-skaters and horse-drawn carriages, and hear carolers singing under fireworks!',
          'The bright brass bell and puffing smokestack of the historic steam train make it feel like stepping right back in time 150 years!'
        ]
      }
    ]
  },
  {
    id: 'MN',
    stateName: 'Minnesota',
    capital: 'Saint Paul',
    nickname: 'Land of 10,000 Lakes',
    region: 'midwest',
    badgeEmoji: '⛄',
    trains: [
      {
        id: 'mn_northshore',
        name: 'North Shore Scenic — Christmas City Express',
        city: 'Duluth, MN',
        type: '❄️ Lake Superior Snowy Storybook Train',
        season: 'Nov – Dec',
        category: 'lights',
        highlights: ['✨ Bentleyville Lights', '📖 Live Story Reading', '❄️ Lake Superior Snow', '🎅 Santa Onboard'],
        photoUrl: mnNorthshoreImg,
        funFacts: [
          'Inspired by the beloved children\'s book "The Christmas City," this snowy train rolls out of the historic Duluth Depot along Lake Superior!',
          'Right near the tracks shines Bentleyville—America\'s largest free walk-through Christmas light display with over 5 MILLION glowing lights!',
          'On board, kids enjoy live holiday music, hot cocoa, cookies, and a read-aloud story while Santa visits every passenger car!',
          'Before boarding, families explore real giant steam and diesel engines inside the Lake Superior Railroad Museum!'
        ]
      }
    ]
  },
  {
    id: 'MS',
    stateName: 'Mississippi',
    capital: 'Jackson',
    nickname: 'Magnolia State',
    region: 'south',
    badgeEmoji: '🎄',
    trains: [
      {
        id: 'ms_gulfport',
        name: 'CPKC Holiday Express & TrainTastic Polar Experience',
        city: 'Meridian & Gulfport, MS',
        type: '✨ Six-Car Glowing Walk-Through Christmas Train',
        season: 'Late Nov – Dec',
        category: 'lights',
        highlights: ['✨ 6-Car Glowing Train', '🎅 Walk Inside to Santa', '🚂 Huge Model Trains', '🔔 Gift of Christmas'],
        photoUrl: msGulfportImg,
        funFacts: [
          'The dazzling CPKC Holiday Express rolls into Meridian\'s Union Station as a six-car Christmas train wrapped from engine to caboose in glowing LED lights!',
          'Kids get to walk right INSIDE the illuminated train cars—including a smiling tank car named Rudy, a Gingerbread Boxcar, and Santa\'s workshop!',
          'Down on the coast in Gulfport, TrainTastic hosts the Polar Experience with pajama nights, sock skating, model trains, and a silver bell from Santa!',
          'Every stop of the Holiday Express raises donations to buy warm winter coats and boots for kids in need!'
        ]
      }
    ]
  },
  {
    id: 'MO',
    stateName: 'Missouri',
    capital: 'Jefferson City',
    nickname: 'Show-Me State',
    region: 'midwest',
    badgeEmoji: '🎡',
    trains: [
      {
        id: 'mo_stlouis',
        name: 'St. Louis Union Station — The Polar Express',
        city: 'St. Louis, MO',
        type: '🎅 Grand Historic Train-Shed Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🏛️ 1894 Grand Hall', '🎅 Official Polar Express', '🔥 Light & Fire Show', '🔔 Silver Bell'],
        photoUrl: moStlouisImg,
        funFacts: [
          'Built in 1894, St. Louis Union Station was once the biggest, busiest train station in the world—and at Christmas it transforms into the Polar Express!',
          'Inside the soaring arched Grand Hall, families watch a dazzling 3D Christmas light show before boarding the real train out in the historic train shed!',
          'Dancing chefs serve hot cocoa and cookies while the train rolls out to the glowing North Pole to pick up Santa Claus!',
          'Every child in pajamas gets a shiny silver sleigh bell straight from Santa!'
        ]
      },
      {
        id: 'mo_branson',
        name: 'Branson Scenic Railway — The Polar Express',
        city: 'Branson, MO',
        type: '🎄 Ozark Foothills Vintage Dome Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🏔️ Ozark Tunnels', '🎅 Official Polar Express', '☕ Hot Cocoa', '✨ Glass Dome Cars'],
        photoUrl: moBransonImg,
        funFacts: [
          'Boarding at the historic 1905 Branson Depot, this Ozark Polar Express winds through dark mountain tunnels and over towering trestles!',
          'Classic 1950s stainless-steel railcars—including sparkling Vista Dome cars—carry pajama-clad kids toward the North Pole!',
          'Chefs serve hot chocolate and cookies as passengers sing Christmas carols and listen to the classic story!',
          'When the train reaches the North Pole, Santa boards to greet every family and hand out keepsake silver bells!'
        ]
      }
    ]
  },
  {
    id: 'MT',
    stateName: 'Montana',
    capital: 'Helena',
    nickname: 'Big Sky Country',
    region: 'mountain',
    badgeEmoji: '🦬',
    trains: [
      {
        id: 'mt_chewchoo',
        name: 'Charlie Russell Chew Choo — North Pole Adventure',
        city: 'Lewistown, MT',
        type: '❄️ Big Sky Country Snowy Santa Train',
        season: 'December',
        category: 'santa',
        highlights: ['🌌 Big Sky Stars', '🎅 Santa & Mrs. Claus', '🍪 Cookies & Cocoa', '🎶 Carolers'],
        photoUrl: mtChewchooImg,
        funFacts: [
          'Operating right in the center of Montana under huge starry winter skies, the North Pole Adventure Train is a beloved Big Sky Christmas tradition!',
          'The 1.5-hour festive ride rolls across historic Central Montana Rail trestles and snow-dusted prairies!',
          'Kids enjoy holiday games, live carolers, warm cookies, and cocoa while waiting for Santa and Mrs. Claus to climb aboard!',
          'Named after famous cowboy artist Charlie Russell, this cheerful train brings holiday magic to snowy Montana winters!'
        ]
      }
    ]
  },
  {
    id: 'NE',
    stateName: 'Nebraska',
    capital: 'Lincoln',
    nickname: 'Cornhusker State',
    region: 'midwest',
    badgeEmoji: '🌾',
    trains: [
      {
        id: 'ne_stuhr',
        name: 'Stuhr Museum — North Pole Express',
        city: 'Grand Island, NE',
        type: '🚂 Historic Prairie Railroad Town Santa Experience',
        season: 'December',
        category: 'santa',
        highlights: ['🏛️ Railroad Town', '🚂 Historic Steam Car', '🎅 Santa\'s Workshop', '☕ Hot Cocoa'],
        photoUrl: neStuhrImg,
        funFacts: [
          'At the Stuhr Museum of the Prairie Pioneer in Grand Island, kids climb aboard an authentic historic train car in an 1890s Railroad Town!',
          'Decked out in garlands and glowing lights, the North Pole Express hosts cozy readings of Christmas stories, songs, and hot cocoa!',
          'Families stroll through lantern-lit wooden boardwalks to visit Santa\'s workshop and old-fashioned holiday shops!',
          'Right nearby on display sits real historic Union Pacific steam locomotive #437—a giant iron horse from Nebraska\'s railroad heritage!'
        ]
      }
    ]
  },
  {
    id: 'NV',
    stateName: 'Nevada',
    capital: 'Carson City',
    nickname: 'Silver State',
    region: 'west',
    badgeEmoji: '🎰',
    trains: [
      {
        id: 'nv_vt',
        name: 'Virginia & Truckee — The Polar Express',
        city: 'Carson City, NV',
        type: '🚂 Historic Silver-Mining Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🏔️ Sierra Nevada', '🔔 Silver Sleigh Bell', '☕ Hot Cocoa'],
        photoUrl: nvVtImg,
        funFacts: [
          'Originally built in 1869 during the famous Comstock silver rush, the Virginia & Truckee is known as the "Queen of the Short Lines"!',
          'Every winter, it transforms into an official Polar Express rolling from Carson City toward the starry Sierra Nevada mountains!',
          'Kids in pajamas sip hot cocoa, eat cookies, and watch for the sparkling North Pole village outside the train windows!',
          'Santa climbs aboard to present every child with a real silver sleigh bell—fitting for Nevada, the Silver State!'
        ]
      },
      {
        id: 'nv_nnry',
        name: 'Nevada Northern Railway — Santa\'s Reindeer Flyer',
        city: 'Ely, NV',
        type: '🚂 Real 1909 Steam Locomotive Desert Snow Train',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🚂 Real 1909 Steam', '🐱 Meet Dirt the Cat', '🎅 Santa Boards Train', '❄️ High Desert Snow'],
        photoUrl: nvNnryImg,
        funFacts: [
          'Pulling Santa\'s Reindeer Flyer is a REAL century-old coal-burning steam locomotive—often legendary Engine #93 built in 1909!',
          'The Nevada Northern Railway in Ely is famous for its friendly shop cats who live right in the historic steam engine house!',
          'As the vintage train puffs through the snowy high desert to the "North Pole," Santa hops on board to meet every child!',
          'It is one of the best-preserved historic railroad yards in the entire United States—a National Historic Landmark!'
        ]
      }
    ]
  },
  {
    id: 'NH',
    stateName: 'New Hampshire',
    capital: 'Concord',
    nickname: 'Granite State',
    region: 'northeast',
    badgeEmoji: '⛷️',
    trains: [
      {
        id: 'nh_conway',
        name: 'Conway Scenic Railroad — Santa\'s Holiday Express',
        city: 'North Conway, NH',
        type: '❄️ White Mountains Snowy Steam & Vintage Train',
        season: 'Nov – Dec',
        category: 'mountain',
        highlights: ['🏔️ White Mountains', '🎅 Santa & Elves', '🍪 Hot Cocoa', '🏛️ 1874 Victorian Depot'],
        photoUrl: nhConwayImg,
        funFacts: [
          'Departing from a gorgeous 1874 Russian-Victorian train station in North Conway, this train glides straight through the snowy White Mountains!',
          'Santa Claus and cheerful elves ride through the warm vintage passenger cars passing out cookies, hot cocoa, and gifts to kids!',
          'In winter, Conway Scenic also runs its famous Snow Train right past frozen waterfalls and pine forests dusted in powder!',
          'You can even climb up into a glass-topped dome car for panoramic views of snow-capped Mount Washington!'
        ]
      },
      {
        id: 'nh_granite',
        name: 'Granite State Scenic — Journey to the North Pole',
        city: 'Lincoln, NH',
        type: '🎄 Storybook Riverfront Christmas Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['📖 Live Theatre Show', '✨ Twinkling River', '🎅 Santa\'s Workshop', '☕ Hot Chocolate'],
        photoUrl: nhGraniteImg,
        funFacts: [
          'This magical two-hour holiday adventure rolls right along the snowy Pemigewasset River in Lincoln, New Hampshire!',
          'Friendly elves serve hot cocoa and freshly baked cookies while reading a special holiday storybook aloud!',
          'When the train pulls into the glowing North Pole, families step off to visit Santa\'s Workshop and meet Santa himself!',
          'Every child receives a special gift and listens to singing Christmas performers all the way home!'
        ]
      }
    ]
  },
  {
    id: 'NJ',
    stateName: 'New Jersey',
    capital: 'Trenton',
    nickname: 'Garden State',
    region: 'northeast',
    badgeEmoji: '🔔',
    trains: [
      {
        id: 'nj_brw',
        name: 'Black River & Western — North Pole Express',
        city: 'Flemington, NJ',
        type: '🚂 Classic New Jersey Santa & Steam Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🎅 Visit Santa & Mrs. Claus', '☕ Hot Cocoa & Cookies', '🚂 Historic Coaches', '🎄 Ringoes Station'],
        photoUrl: njBrwImg,
        funFacts: [
          'Leaving from Flemington, this beloved New Jersey holiday train rolls across the countryside to a twinkling "North Pole" at Ringoes Station!',
          'Santa and Mrs. Claus welcome kids aboard the festive station and vintage heated railcars with hot cocoa and holiday cookies!',
          'Children drop their handwritten letters into a special North Pole mailbox and get a fun Christmas keepsake gift!',
          'The railroad operates restored 1930s passenger coaches and classic steam and diesel locomotives!'
        ]
      }
    ]
  },
  {
    id: 'NM',
    stateName: 'New Mexico',
    capital: 'Santa Fe',
    nickname: 'Land of Enchantment',
    region: 'mountain',
    badgeEmoji: '🌶️',
    trains: [
      {
        id: 'nm_cumbres',
        name: 'Cumbres & Toltec — Santa\'s Holiday Express',
        city: 'Chama, NM',
        type: '🚂 America\'s Highest & Longest Narrow-Gauge Steam',
        season: 'December',
        category: 'steam',
        highlights: ['🏔️ Highest Narrow Gauge', '🚂 1880s Steam Train', '🎅 Santa Rides Along', '🎁 Toy Drive'],
        photoUrl: nmCumbresImg,
        funFacts: [
          'The Cumbres & Toltec is the HIGHEST and LONGEST narrow-gauge steam railroad in all of North America—built way back in 1880!',
          'During December, real coal-fired steam engines pull Santa\'s Holiday Express out of snowy Chama, New Mexico!',
          'Kids ride in warm wooden coaches with festive garlands while Santa visits every car handing out candy canes and holiday cheer!',
          'Families bring toys and canned food as their ticket—helping make Christmas bright for local mountain communities!'
        ]
      }
    ]
  },
  {
    id: 'NY',
    stateName: 'New York',
    capital: 'Albany',
    nickname: 'Empire State',
    region: 'northeast',
    badgeEmoji: '🗽',
    trains: [
      {
        id: 'ny_adirondack',
        name: 'Adirondack Railroad — The Polar Express',
        city: 'Utica, NY',
        type: '❄️ Snowy Adirondack Wilderness Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🏛️ Utica Union Station', '🎅 Official Polar Express', '❄️ Snowy Woods', '🔔 Silver Bell'],
        photoUrl: nyAdirondackImg,
        funFacts: [
          'Passengers depart from magnificent 1914 Utica Union Station—with towering marble columns that look straight out of a holiday movie!',
          'The official Polar Express heads north into the snowy Adirondack wilderness while kids in pajamas sip hot chocolate and sing carols!',
          'When the train arrives at the glowing North Pole, Santa and his elves wave from the snow before boarding to greet every child!',
          'Each rider receives a real silver sleigh bell as the First Gift of Christmas on the ride back to Utica!'
        ]
      },
      {
        id: 'ny_catskill',
        name: 'Catskill Mountain Railroad — The Polar Express',
        city: 'Kingston, NY',
        type: '🎅 Hudson Valley Official Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🏔️ Catskill Foothills', '☕ Dancing Chefs', '🧥 Pajama Ride'],
        photoUrl: nyCatskillImg,
        funFacts: [
          'Rolling out of historic Kingston in New York\'s Hudson Valley, this hugely popular Polar Express chugs right toward the Catskill Mountains!',
          'Singing chefs dance down the aisles serving warm hot chocolate and cookies as the classic Christmas story is read aloud!',
          'Outside the windows, magical glowing lights mark the arrival at the North Pole where Santa hops aboard!',
          'It is one of the busiest and most joyful official Polar Express rides in the entire Northeast!'
        ]
      }
    ]
  },
  {
    id: 'NC',
    stateName: 'North Carolina',
    capital: 'Raleigh',
    nickname: 'Tar Heel State',
    region: 'south',
    badgeEmoji: '🐻',
    trains: [
      {
        id: 'nc_gsmr',
        name: 'Great Smoky Mountains — The Polar Express',
        city: 'Bryson City, NC',
        type: '🚂 Famous Smoky Mountain Steam Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🚂 Steam Engine 1702', '🏔️ Smoky Mountains', '🎅 Official Polar Express', '🔔 Silver Bell'],
        photoUrl: ncGsmrImg,
        funFacts: [
          'Set in the heart of the Great Smoky Mountains, this is one of the largest and most beloved Polar Express train rides in the whole country!',
          'Many departures are pulled by historic 1942 steam locomotive #1702, puffing dramatic steam clouds into the chilly mountain night!',
          'Pajama-clad kids sip hot cocoa, munch on cookies, and watch the glowing North Pole appear deep in the mountain valley!',
          'Santa climbs aboard to greet every single child and hand out gleaming silver sleigh bells!'
        ]
      }
    ]
  },
  {
    id: 'ND',
    stateName: 'North Dakota',
    capital: 'Bismarck',
    nickname: 'Peace Garden State',
    region: 'mountain',
    badgeEmoji: '🌟',
    trains: [
      {
        id: 'nd_cpkc',
        name: 'CPKC Holiday Train — Glowing Concert Train',
        city: 'Minot, Enderlin & Harvey, ND',
        type: '✨ 1,000-Foot-Long LED Concert Christmas Train',
        season: 'December',
        category: 'lights',
        highlights: ['✨ 100s of 1000s LEDs', '🎸 Live Boxcar Stage', '❄️ Snowy Prairie', '🎁 Food Bank Drive'],
        photoUrl: ndCpkcImg,
        funFacts: [
          'Every December, the jaw-dropping CPKC Holiday Train glows like a moving rainbow across snowy North Dakota—stopping in Minot, Enderlin, Carrington, and Harvey!',
          'Fourteen railcars stretched nearly 1,000 feet long are covered in hundreds of thousands of bright LED Christmas lights, snowmen, and reindeer!',
          'When it pulls into town, the side wall of a special boxcar folds down to become a real concert stage with live holiday bands!',
          'Admission is totally free—families just bring a canned food donation to help neighbors stay warm and fed for Christmas!'
        ]
      }
    ]
  },
  {
    id: 'OH',
    stateName: 'Ohio',
    capital: 'Columbus',
    nickname: 'Buckeye State',
    region: 'midwest',
    badgeEmoji: '🌰',
    trains: [
      {
        id: 'oh_cuyahoga',
        name: 'Cuyahoga Valley Scenic — North Pole Adventure',
        city: 'Independence, OH',
        type: '🎄 National Park Nighttime Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🏞️ National Park Ride', '🎅 Santa & Elves', '💌 Mail to North Pole', '☕ Cocoa & Cookies'],
        photoUrl: ohCuyahogaImg,
        funFacts: [
          'This magical Christmas train glides right through Cuyahoga Valley National Park in Ohio—one of the few holiday trains inside a US National Park!',
          'Kids write letters to Santa right at the station and mail them in the official North Pole mailbox before climbing aboard!',
          'Playful elves lead sing-alongs, read holiday tales, and serve hot cocoa and cookies all the way to the glowing North Pole!',
          'Keep your eyes open along the frosted Cuyahoga River—bald eagles and white-tailed deer live in the snowy woods!'
        ]
      },
      {
        id: 'oh_lebanon',
        name: 'Lebanon Mason Monroe — North Pole Express',
        city: 'Lebanon, OH',
        type: '🎅 Historic Vintage Coach North Pole Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🎅 Santa & Elves', '🔔 Holiday Bell', '☕ Hot Chocolate', '🚂 1930s Coaches'],
        photoUrl: ohLebanonImg,
        funFacts: [
          'Departing from charming historic Lebanon, Ohio, the LM&M North Pole Express carries families in cozy 1930s passenger coaches!',
          'Every car sparkles with colorful lights, tinsel, and wreaths while cheerful elves entertain kids with songs and stories!',
          'Santa Claus walks right down the aisle to greet every child, hear Christmas wishes, and hand out a special holiday bell!',
          'Warm hot chocolate and sweet cookies keep everyone smiling on the frosty 1-hour round trip through Warren County!'
        ]
      }
    ]
  },
  {
    id: 'OK',
    stateName: 'Oklahoma',
    capital: 'Oklahoma City',
    nickname: 'Sooner State',
    region: 'south',
    badgeEmoji: '🤠',
    trains: [
      {
        id: 'ok_okc',
        name: 'Oklahoma Railway Museum — The Polar Express',
        city: 'Oklahoma City, OK',
        type: '🎅 Prairie Official Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🧥 Pajamas Encouraged', '☕ Dancing Chefs', '🔔 Silver Bell'],
        photoUrl: okOkcImg,
        funFacts: [
          'Departing from the Oklahoma Railway Museum in Oklahoma City, this official Polar Express turns the prairie night into a North Pole adventure!',
          'Conductors punch every child\'s golden ticket while lively chefs dance down the aisle serving hot chocolate and cookies!',
          'Families listen to the classic Polar Express story and cheer when the glowing North Pole village comes into view!',
          'Santa climbs aboard to visit every seat and present each child with a shiny silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'OR',
    stateName: 'Oregon',
    capital: 'Salem',
    nickname: 'Beaver State',
    region: 'west',
    badgeEmoji: '🌲',
    trains: [
      {
        id: 'or_portland',
        name: 'Oregon Rail Heritage — Holiday Express',
        city: 'Portland, OR',
        type: '✨ Legendary Daylight Steam Christmas Lights Train',
        season: 'Late Nov – Dec',
        category: 'lights',
        highlights: ['🚂 Famous SP 4449 Steam', '✨ 1000s of Lights', '🎅 Santa Onboard', '🌊 Willamette River'],
        photoUrl: orPortlandImg,
        funFacts: [
          'Pulled by legendary historic steam locomotives like the iconic red-and-orange Southern Pacific 4449 Daylight or SP&S 700, this train is a true superstar!',
          'The whole steam engine and its vintage railcars are decked out in thousands of glittering holiday lights along Portland\'s Willamette River!',
          'Santa and his elves stroll through the warm decorated cars greeting children and posing for photos!',
          'Every ride helps support the Oregon Rail Heritage Center—where kids can visit the giant steam locomotives up close all year round!'
        ]
      },
      {
        id: 'or_mthood',
        name: 'Mount Hood Railroad — The Polar Express',
        city: 'Hood River, OR',
        type: '🏔️ Snowy Volcano-View Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🏔️ Mount Hood Views', '🎅 Official Polar Express', '☕ Hot Cocoa', '🔔 Silver Bell'],
        photoUrl: orMthoodImg,
        funFacts: [
          'Chugging through orchards and pine forests near snow-capped Mount Hood, this historic 1906 railroad hosts an official Polar Express!',
          'Kids wear pajamas as singing chefs serve hot chocolate and cookies while the classic movie music fills the vintage coaches!',
          'The train rolls up the Hood River Valley to the sparkling North Pole where Santa climbs aboard!',
          'Every child takes home the First Gift of Christmas—a real silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'PA',
    stateName: 'Pennsylvania',
    capital: 'Harrisburg',
    nickname: 'Keystone State',
    region: 'northeast',
    badgeEmoji: '🔔',
    trains: [
      {
        id: 'pa_strasburg',
        name: 'Strasburg Rail Road — Santa\'s Paradise Express',
        city: 'Strasburg, PA',
        type: '🚂 America\'s Oldest Operating Steam Railroad',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['📜 Operating Since 1832', '🚂 Real Coal Steam', '🎅 Santa Rides Along', '✨ Night Before Christmas'],
        photoUrl: paStrasburgImg,
        funFacts: [
          'Founded in 1832, Strasburg Rail Road in Amish Country is the OLDEST continuously operating railroad in the entire United States!',
          'Giant, authentic coal-burning steam locomotives pull beautifully decorated wooden coaches through snowy Lancaster County farmland!',
          'On Santa\'s Paradise Express, Santa climbs aboard to visit kids, while evening riders can enjoy the cozy Night Before Christmas Train in pajamas!',
          'Right across the street sits the Railroad Museum of Pennsylvania with over 100 historic locomotives to explore!'
        ]
      },
      {
        id: 'pa_colebrookdale',
        name: 'Colebrookdale — \'Twas the Night Before Christmas',
        city: 'Boyertown, PA',
        type: '✨ Victorian Parlor Car Holiday Steam & Diesel Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🎩 Victorian Coaches', '🎅 Santa Visits', '☕ Hot Cider & Cocoa', '🌲 Secret Valley'],
        photoUrl: paColebrookdaleImg,
        funFacts: [
          'Winding through the "Secret Valley" of Pennsylvania, this gorgeous railroad restores 100-year-old Victorian parlor and dining cars!',
          'At Christmastime, every wood-paneled coach sparkles with garlands, velvet ribbons, and twinkling fairy lights!',
          'Kids hear a magical reading of "\'Twas the Night Before Christmas," sip hot cocoa, and receive a special gift from Santa!',
          'The historic railroad was saved from abandonment by local train lovers who lovingly rebuilt its scenic bridges and vintage cars!'
        ]
      },
      {
        id: 'pa_newhope',
        name: 'New Hope Railroad — Santa\'s Steam Train Ride',
        city: 'New Hope, PA',
        type: '🚂 Historic Bucks County Santa Steam Train',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🚂 Historic Steam', '🎅 Santa & Mrs. Claus', '🎶 Live Musicians', '☕ Hot Cocoa'],
        photoUrl: paNewhopeImg,
        funFacts: [
          'Departing from the charming 1891 witch\'s-hat depot in New Hope, this classic holiday train winds through picturesque Bucks County hills!',
          'Live musicians stroll through the decorated 1920s railcars playing cheerful Christmas carols while kids sip hot chocolate!',
          'Santa and Mrs. Claus greet every child at their seat and hand out a special keepsake holiday gift!',
          'The historic New Hope station itself is covered from roof to platform in dazzling Christmas lights!'
        ]
      }
    ]
  },
  {
    id: 'RI',
    stateName: 'Rhode Island',
    capital: 'Providence',
    nickname: 'Ocean State',
    region: 'northeast',
    badgeEmoji: '⚓',
    trains: [
      {
        id: 'ri_blackstone',
        name: 'Blackstone Valley — The Polar Express',
        city: 'Woonsocket, RI',
        type: '🎅 New England\'s Classic Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🎅 Official Polar Express', '🍪 Cookies & Cocoa', '🧥 Pajama Ride', '🔔 Silver Bell'],
        photoUrl: riBlackstoneImg,
        funFacts: [
          'Departing from historic Woonsocket Depot, the Blackstone Valley Polar Express is one of the longest-running and most popular holiday trains in New England!',
          'Riders dress in cozy pajamas for the 90-minute trip through the scenic Blackstone River Valley!',
          'Jolly conductors punch golden tickets while chefs serve hot cocoa and cookies and lead festive Christmas sing-alongs!',
          'Santa boards at the glowing North Pole to hand every child a real silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'SC',
    stateName: 'South Carolina',
    capital: 'Columbia',
    nickname: 'Palmetto State',
    region: 'south',
    badgeEmoji: '🌴',
    trains: [
      {
        id: 'sc_museum',
        name: 'South Carolina Railroad Museum — North Pole Express',
        city: 'Winnsboro, SC',
        type: '🎄 Historic Rockton, Rion & Western Santa Train',
        season: 'December',
        category: 'santa',
        highlights: ['🎅 Personal Santa Visit', '✨ Twilight Express', '🍪 Cocoa & Cookies', '🚂 Historic Line'],
        photoUrl: scMuseumImg,
        funFacts: [
          'Operating on the historic Rockton, Rion & Western Railroad in Winnsboro, this joyful train takes families on a 90-minute holiday ride!',
          'There are no long lines to see Santa—he walks right through the decorated train cars visiting every single child personally!',
          'Evening rides on Santa\'s Twilight Express glow with Christmas lights against the dark Carolina pine woods!',
          'Every child gets hot cocoa, a sweet treat, and a special holiday memory at the South Carolina Railroad Museum!'
        ]
      }
    ]
  },
  {
    id: 'SD',
    stateName: 'South Dakota',
    capital: 'Pierre',
    nickname: 'Mount Rushmore State',
    region: 'mountain',
    badgeEmoji: '🗿',
    trains: [
      {
        id: 'sd_1880',
        name: '1880 Train — Black Hills Holiday Express',
        city: 'Hill City, SD',
        type: '🚂 Snowy Black Hills Vintage Steam Train',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🚂 Historic Steam', '🏔️ Black Hills Pines', '🎅 Santa & Mrs. Claus', '🔔 Silver Bell'],
        photoUrl: sd1880Img,
        funFacts: [
          'Right near Mount Rushmore in Hill City, the famous 1880 Train puffs through the snow-dusted Black Hills National Forest!',
          'Pulled by an authentic vintage steam locomotive, the 1-hour round trip journeys straight to the glowing "North Pole"!',
          'Kids sip hot cocoa, munch sugar cookies and candy canes, and sing carols while Santa and Mrs. Claus board the train!',
          'Every child receives a shiny silver bell from Santa as steam billows past the towering pine trees!'
        ]
      }
    ]
  },
  {
    id: 'TN',
    stateName: 'Tennessee',
    capital: 'Nashville',
    nickname: 'Volunteer State',
    region: 'south',
    badgeEmoji: '🎸',
    trains: [
      {
        id: 'tn_tvrm',
        name: 'Tennessee Valley Railroad — North Pole Limited',
        city: 'Chattanooga, TN',
        type: '🚂 Historic Steam & Illuminated North Pole Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🚂 Vintage Railroad', '✨ Illuminated Displays', '🎅 Santa Onboard', '📖 Holiday Stories'],
        photoUrl: tnTvrmImg,
        funFacts: [
          'Departing from Grand Junction Station in Chattanooga, the North Pole Limited takes families on a magical twilight journey!',
          'Along the historic tracks, colorful illuminated holiday light scenes glow in the woods on the way to the North Pole!',
          'Kids enjoy storytelling, sing-alongs, and warm refreshments before Santa climbs aboard to hand out a special keepsake!',
          'The Tennessee Valley Railroad Museum has been lovingly preserving real Southern steam locomotives since 1961!'
        ]
      }
    ]
  },
  {
    id: 'TX',
    stateName: 'Texas',
    capital: 'Austin',
    nickname: 'Lone Star State',
    region: 'south',
    badgeEmoji: '🤠',
    trains: [
      {
        id: 'tx_palestine',
        name: 'Texas State Railroad — The Polar Express',
        city: 'Palestine, TX',
        type: '🚂 East Texas Piney Woods Steam Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🚂 Historic Steam', '🌲 Piney Woods', '🎅 Official Polar Express', '🔔 Silver Bell'],
        photoUrl: txPalestineImg,
        funFacts: [
          'Deep in the towering East Texas Piney Woods, the official Railroad of Texas transforms into a real steam-powered Polar Express!',
          'Pajama-clad kids board vintage heated coaches as dancing chefs serve hot cocoa and cookies along the dark forest tracks!',
          'When the glowing North Pole village appears through the pines, Santa climbs aboard to greet every single child!',
          'Every rider gets a silver sleigh bell before steaming back to the historic Palestine depot!'
        ]
      },
      {
        id: 'tx_grapevine',
        name: 'Grapevine Vintage Railroad — North Pole Express',
        city: 'Grapevine, TX',
        type: '🎄 Christmas Capital of Texas Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🎄 Christmas Capital TX', '🎅 Santa & Elves', '🍪 Frosty Chocolate Milk', '✨ Million Lights'],
        photoUrl: txGrapevineImg,
        funFacts: [
          'Grapevine is officially called the "Christmas Capital of Texas"—with over 1,400 holiday events and millions of sparkling lights!',
          'Kids climb aboard authentic 1920s Victorian coaches for the North Pole Express, complete with Broadway-style singing elves!',
          'Passengers receive a souvenir mug filled with delicious chocolate milk, a yummy cookie, and a special "We Believe" silver bell!',
          'At the North Pole Forest, families walk through snowy pine trees to take photos right with Santa Claus!'
        ]
      }
    ]
  },
  {
    id: 'UT',
    stateName: 'Utah',
    capital: 'Salt Lake City',
    nickname: 'Beehive State',
    region: 'mountain',
    badgeEmoji: '🏔️',
    trains: [
      {
        id: 'ut_heber',
        name: 'Heber Valley Railroad — North Pole Express',
        city: 'Heber City, UT',
        type: '❄️ Wasatch Mountain Snowy North Pole Train',
        season: 'Nov – Dec',
        category: 'mountain',
        highlights: ['🏔️ Wasatch Mountains', '🎅 Santa & Elves', '☕ Hot Cocoa & Cookies', '🎶 Sing-Alongs'],
        photoUrl: utHeberImg,
        funFacts: [
          'Known as the "Heber Creeper," this historic Utah railroad puffs through the breathtaking snow-covered Wasatch Mountains near Park City!',
          'On the 90-minute North Pole Express, playful elves entertain every coach with songs, jokes, hot cocoa, and Mrs. Claus\'s famous chocolate-chip cookies!',
          'When the train reaches the North Pole, Santa hops on board to greet each child and hand out a special Christmas gift!',
          'Classic historic steam and diesel engines pull the festive cars past frosted meadows and deer tracks in the snow!'
        ]
      }
    ]
  },
  {
    id: 'VT',
    stateName: 'Vermont',
    capital: 'Montpelier',
    nickname: 'Green Mountain State',
    region: 'northeast',
    badgeEmoji: '🍁',
    trains: [
      {
        id: 'vt_burlington',
        name: 'Burlington — The Polar Express Train Ride',
        city: 'Burlington, VT',
        type: '❄️ Snowy Lake Champlain Polar Express',
        season: 'December',
        category: 'polar_express',
        highlights: ['❄️ Real Vermont Snow', '🎅 Official Polar Express', '☕ Hot Cocoa', '🔔 Silver Bell'],
        photoUrl: vtBurlingtonImg,
        funFacts: [
          'Departing from Burlington near snowy Lake Champlain, this beloved Vermont Polar Express raises funds for the Vermont Children\'s Trust Foundation!',
          'Families bundle up in pajamas as conductors punch golden tickets and cheerful chefs serve hot chocolate and cookies!',
          'Snowy New England pine forests glide past the windows on the journey to the twinkling North Pole!',
          'Santa climbs aboard to greet every child and hand out the First Gift of Christmas—a shiny silver sleigh bell!'
        ]
      }
    ]
  },
  {
    id: 'VA',
    stateName: 'Virginia',
    capital: 'Richmond',
    nickname: 'Old Dominion',
    region: 'south',
    badgeEmoji: '🏛️',
    trains: [
      {
        id: 'va_shenandoah',
        name: 'Virginia Scenic Railway — Santa Express',
        city: 'Staunton, VA',
        type: '🎄 Shenandoah Valley Vintage Dome Santa Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🏔️ Shenandoah Valley', '✨ Holiday Dome Cars', '🎅 Santa Visits', '🍪 Festive Sweets'],
        photoUrl: vaShenandoahImg,
        funFacts: [
          'Rolling out of historic Staunton through the gorgeous Shenandoah Valley, the Santa Express glides past rolling Virginia hills and farms!',
          'Restored 1940s and 1950s stainless-steel passenger cars sparkle with wreaths, ornaments, and holiday lights inside and out!',
          'Kids enjoy seasonal sweets, holiday music, and a personal visit from Santa Claus right at their seats!',
          'Virginia is also famous for Roanoke\'s legendary streamlined steam locomotive N&W 611—the "Queen of Steam"!'
        ]
      }
    ]
  },
  {
    id: 'WA',
    stateName: 'Washington',
    capital: 'Olympia',
    nickname: 'Evergreen State',
    region: 'west',
    badgeEmoji: '🌲',
    trains: [
      {
        id: 'wa_mtrainier',
        name: 'Mt. Rainier Scenic Railroad — Santa Express',
        city: 'Elbe, WA',
        type: '🚂 Evergreen Forest Steam Santa Train',
        season: 'Nov – Dec',
        category: 'steam',
        highlights: ['🏔️ Near Mt. Rainier', '🚂 Historic Steam', '🎅 Santa Onboard', '🌲 Giant Evergreens'],
        photoUrl: waMtrainierImg,
        funFacts: [
          'Departing from the quaint logging town of Elbe in the shadow of towering Mount Rainier, this historic train winds through mossy evergreen forests!',
          'Kids ride in warm vintage railcars adorned with garlands and twinkling lights while steam echoes through the tall Douglas firs!',
          'Santa Claus greets every child on board with holiday treats, stories, and joyful Christmas photo moments!',
          'Mt. Rainier Scenic Railroad operates rare historic geared logging steam locomotives like Heislers, Shays, and Climaxes!'
        ]
      },
      {
        id: 'wa_chehalis',
        name: 'Chehalis-Centralia Railroad — The Polar Express',
        city: 'Chehalis, WA',
        type: '🎅 Pacific Northwest Steam Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🚂 1916 Steam Engine', '🎅 Official Polar Express', '☕ Hot Cocoa', '🔔 Silver Bell'],
        photoUrl: waChehalisImg,
        funFacts: [
          'This cozy Pacific Northwest railroad brings the Polar Express and Santa Steam Trains to life across the scenic Chehalis River valley!',
          'Its star locomotive is a classic 1916 Baldwin logging steam engine that puffs dramatically through the misty winter woods!',
          'Kids wear pajamas, drink hot cocoa, eat cookies, and listen to the story of the Polar Express!',
          'Santa greets every child with holiday cheer and presents them with their very own silver bell!'
        ]
      }
    ]
  },
  {
    id: 'WV',
    stateName: 'West Virginia',
    capital: 'Charleston',
    nickname: 'Mountain State',
    region: 'south',
    badgeEmoji: '⛰️',
    trains: [
      {
        id: 'wv_cass',
        name: 'Cass Scenic Railroad — Christmas at Cass',
        city: 'Cass, WV',
        type: '🚂 Mountain Shay Steam Christmas Train',
        season: 'December',
        category: 'steam',
        highlights: ['🚂 Rare Shay Steam', '❄️ Snowy Mountains', '🎅 Santa & Carols', '🏘️ Historic Mill Town'],
        photoUrl: wvCassImg,
        funFacts: [
          'Cass Scenic Railroad is home to the world\'s LARGEST fleet of historic geared Shay steam locomotives—built to climb super-steep mountain tracks!',
          'During Christmas at Cass, heated vintage coaches rumble along the snowy Greenbrier River past a real 1901 company logging town!',
          'Kids enjoy holiday music, hot cocoa, cookies, and a festive visit with Santa Claus surrounded by snowy Appalachian peaks!',
          'Watch the side-mounted gears on the Shay locomotive spin furiously as it puffs up the mountain grade!'
        ]
      },
      {
        id: 'wv_potomac',
        name: 'Potomac Eagle Scenic — North Pole Express',
        city: 'Romney, WV',
        type: '🎄 Eagle-Valley Pajama North Pole Train',
        season: 'Nov – Dec',
        category: 'santa',
        highlights: ['🦅 Bald Eagle Trough', '🧥 Pajama Ride', '🎅 Help Save Christmas', '🍪 Cocoa & Cookies'],
        photoUrl: wvPotomacImg,
        funFacts: [
          'The Potomac Eagle winds through a rocky mountain canyon called "The Trough" where wild American bald eagles soar right over the train!',
          'On the North Pole Express, kids join Santa and playful elves on a festive mission to bring holiday magic to life!',
          'Warm 1950s dining and club cars sparkle with Christmas lights while passengers sip cocoa and eat holiday cookies!',
          'Every child gets a special Christmas bell and waves at the glowing holiday scenes outside the windows!'
        ]
      }
    ]
  },
  {
    id: 'WI',
    stateName: 'Wisconsin',
    capital: 'Madison',
    nickname: 'Badger State',
    region: 'midwest',
    badgeEmoji: '🧀',
    trains: [
      {
        id: 'wi_nrm',
        name: 'National Railroad Museum — The Polar Express',
        city: 'Green Bay, WI',
        type: '🎅 Giant Train-Museum Polar Express',
        season: 'Nov – Dec',
        category: 'polar_express',
        highlights: ['🏛️ National RR Museum', '🎅 Official Polar Express', '☕ Dancing Chefs', '🔔 Silver Bell'],
        photoUrl: wiNrmImg,
        funFacts: [
          'Hosted inside the famous National Railroad Museum in Green Bay, this official Polar Express is one of Wisconsin\'s biggest Christmas traditions!',
          'Before boarding the moving train, families walk through a glowing winter wonderland surrounded by giant historic locomotives!',
          'Once on board, dancing chefs serve hot cocoa and cookies while theatrical actors bring the Polar Express story to life!',
          'Santa climbs onto the train at the North Pole to greet every pajama-clad kid and hand out real silver sleigh bells!'
        ]
      }
    ]
  },
  {
    id: 'WY',
    stateName: 'Wyoming',
    capital: 'Cheyenne',
    nickname: 'Equality State',
    region: 'mountain',
    badgeEmoji: '🦬',
    trains: [
      {
        id: 'wy_cheyenne',
        name: 'Cheyenne & Douglas Depot — Union Pacific Steam Holiday',
        city: 'Cheyenne & Douglas, WY',
        type: '🚂 Home of Giant Big Boy 4014 & Depot Polar Express',
        season: 'December',
        category: 'steam',
        highlights: ['🚂 Home of Big Boy 4014', '🏛️ 1886 Cheyenne Depot', '📖 Polar Express Coach', '❄️ Snowy Rockies'],
        photoUrl: wyCheyenneImg,
        funFacts: [
          'Cheyenne, Wyoming is the home base of Union Pacific Big Boy #4014—the LARGEST, heaviest operating steam locomotive on planet Earth!',
          'During Christmas, Wyoming\'s grand 1886 Cheyenne Depot glows with giant Christmas trees, festive wreaths, and holiday model train layouts!',
          'Up the tracks at the historic Douglas Railroad Museum, families climb aboard a real vintage railroad coach for holiday caroling and Polar Express story readings!',
          'Wyoming\'s wide snowy plains and historic roundhouses helped connect America\'s very first Transcontinental Railroad!'
        ]
      }
    ]
  }
]

export const ALL_TRAINS_COUNT = statesData.reduce((sum, s) => sum + (s.trains?.length || 0), 0)

export const statesById = new Map(
  statesData.map((state) => [state.id.toUpperCase(), state])
)

export function getStateById(id) {
  if (!id) return null
  return statesById.get(id.toUpperCase()) || null
}

export function getTrainCategory(train) {
  if (!train) return 'santa'
  if (train.category) return train.category
  const text = `${train.name} ${train.type}`.toLowerCase()
  if (text.includes('polar express')) return 'polar_express'
  if (text.includes('lights') || text.includes('holiday train') || text.includes('led')) return 'lights'
  if (text.includes('steam') || text.includes('1880') || text.includes('shay')) return 'steam'
  if (text.includes('mountain') || text.includes('canyon') || text.includes('gorge') || text.includes('snow')) return 'mountain'
  return 'santa'
}

export const REGION_PRESETS = [
  { id: 'usa', label: '🇺🇸 Whole USA', zoom: 1, x: 0, y: 0 },
  { id: 'west', label: '🌉 West Coast', zoom: 2.0, x: 32, y: 2 },
  { id: 'mountain', label: '🏔️ Rockies', zoom: 2.1, x: 16, y: 4 },
  { id: 'midwest', label: '❄️ Midwest', zoom: 2.3, x: -6, y: 12 },
  { id: 'south', label: '🤠 South', zoom: 2.0, x: -10, y: -16 },
  { id: 'northeast', label: '🎄 Northeast', zoom: 2.8, x: -34, y: 18 },
  { id: 'alaska_hawaii', label: '🌺 AK & HI', zoom: 2.7, x: 30, y: -32 },
]
