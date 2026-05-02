// Compendium of Physical Activities (2011)
// Based on Ainsworth et al. research
// MET = Metabolic Equivalent of Task

export interface PhysicalActivity {
  id: string;
  category: string;
  activity: string;
  mets: number;
}

export const physicalActivities: PhysicalActivity[] = [
  {
    "id": "act_01003",
    "category": "Bicycling",
    "activity": "bicycling, mountain, uphill, vigorous",
    "mets": 14
  },
  {
    "id": "act_01004",
    "category": "Bicycling",
    "activity": "bicycling, mountain, competitive, racing",
    "mets": 16
  },
  {
    "id": "act_01008",
    "category": "Bicycling",
    "activity": "bicycling, BMX",
    "mets": 8.5
  },
  {
    "id": "act_01009",
    "category": "Bicycling",
    "activity": "bicycling, mountain, general",
    "mets": 8.5
  },
  {
    "id": "act_01010",
    "category": "Bicycling",
    "activity": "bicycling, <10 mph, leisure, to work or for pleasure (Taylor Code 115)",
    "mets": 4
  },
  {
    "id": "act_01011",
    "category": "Bicycling",
    "activity": "bicycling, to/from work, self selected pace",
    "mets": 6.8
  },
  {
    "id": "act_01013",
    "category": "Bicycling",
    "activity": "bicycling, on dirt or farm road, moderate pace",
    "mets": 5.8
  },
  {
    "id": "act_01015",
    "category": "Bicycling",
    "activity": "bicycling, general",
    "mets": 7.5
  },
  {
    "id": "act_01018",
    "category": "Bicycling",
    "activity": "bicycling, leisure, 5.5 mph",
    "mets": 3.5
  },
  {
    "id": "act_01019",
    "category": "Bicycling",
    "activity": "bicycling, leisure, 9.4 mph",
    "mets": 5.8
  },
  {
    "id": "act_01020",
    "category": "Bicycling",
    "activity": "bicycling, 10-11.9 mph, leisure, slow, light effort",
    "mets": 6.8
  },
  {
    "id": "act_01030",
    "category": "Bicycling",
    "activity": "bicycling, 12-13.9 mph, leisure, moderate effort",
    "mets": 8
  },
  {
    "id": "act_01040",
    "category": "Bicycling",
    "activity": "bicycling, 14-15.9 mph, racing or leisure, fast, vigorous effort",
    "mets": 10
  },
  {
    "id": "act_01050",
    "category": "Bicycling",
    "activity": "bicycling, 16-19 mph, racing/not drafting or > 19 mph drafting, very fast, racing general",
    "mets": 12
  },
  {
    "id": "act_01060",
    "category": "Bicycling",
    "activity": "bicycling, > 20 mph, racing, not drafting",
    "mets": 15.8
  },
  {
    "id": "act_01065",
    "category": "Bicycling",
    "activity": "bicycling, 12 mph, seated, hands on brake hoods or bar drops, 80 rpm",
    "mets": 8.5
  },
  {
    "id": "act_01066",
    "category": "Bicycling",
    "activity": "bicycling, 12 mph, standing, hands on brake hoods, 60 rpm",
    "mets": 9
  },
  {
    "id": "act_01070",
    "category": "Bicycling",
    "activity": "unicycling",
    "mets": 5
  },
  {
    "id": "act_02001",
    "category": "Conditioning Exercise",
    "activity": "activity promoting video game (e.g., Wii Fit), light effort (e.g., balance, yoga)",
    "mets": 2.3
  },
  {
    "id": "act_02003",
    "category": "Conditioning Exercise",
    "activity": "activity promoting video game (e.g., Wii Fit), moderate effort (e.g., aerobic, resistance)",
    "mets": 3.8
  },
  {
    "id": "act_02005",
    "category": "Conditioning Exercise",
    "activity": "activity promoting video/arcade game (e.g., Exergaming, Dance Dance Revolution), vigorous effort",
    "mets": 7.2
  },
  {
    "id": "act_02008",
    "category": "Conditioning Exercise",
    "activity": "army type obstacle course exercise, boot camp training program",
    "mets": 5
  },
  {
    "id": "act_02010",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, general",
    "mets": 7
  },
  {
    "id": "act_02011",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 30-50 watts, very light to light effort",
    "mets": 3.5
  },
  {
    "id": "act_02012",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 90-100 watts, moderate to vigorous effort",
    "mets": 6.8
  },
  {
    "id": "act_02013",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 101-160 watts, vigorous effort",
    "mets": 8.8
  },
  {
    "id": "act_02014",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 161-200 watts, vigorous effort",
    "mets": 11
  },
  {
    "id": "act_02015",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 201-270 watts, very vigorous effort",
    "mets": 14
  },
  {
    "id": "act_02017",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, 51-89 watts, light-to-moderate effort",
    "mets": 4.8
  },
  {
    "id": "act_02019",
    "category": "Conditioning Exercise",
    "activity": "bicycling, stationary, RPM/Spin bike class",
    "mets": 8.5
  },
  {
    "id": "act_02020",
    "category": "Conditioning Exercise",
    "activity": "calisthenics (e.g., push ups, sit ups, pull-ups, jumping jacks), vigorous effort",
    "mets": 8
  },
  {
    "id": "act_02022",
    "category": "Conditioning Exercise",
    "activity": "calisthenics (e.g., push ups, sit ups, pull-ups, lunges), moderate effort",
    "mets": 3.8
  },
  {
    "id": "act_02024",
    "category": "Conditioning Exercise",
    "activity": "calisthenics (e.g., situps, abdominal crunches), light effort",
    "mets": 2.8
  },
  {
    "id": "act_02030",
    "category": "Conditioning Exercise",
    "activity": "calisthenics, light or moderate effort, general (e.g., back exercises), going up & down from floor (Taylor Code 150)",
    "mets": 3.5
  },
  {
    "id": "act_02035",
    "category": "Conditioning Exercise",
    "activity": "circuit training, moderate effort",
    "mets": 4.3
  },
  {
    "id": "act_02040",
    "category": "Conditioning Exercise",
    "activity": "circuit training, including kettlebells, some aerobic movement with minimal rest, general, vigorous intensity",
    "mets": 8
  },
  {
    "id": "act_02045",
    "category": "Conditioning Exercise",
    "activity": "CurvesTM exercise routines in women",
    "mets": 3.5
  },
  {
    "id": "act_02048",
    "category": "Conditioning Exercise",
    "activity": "Elliptical trainer, moderate effort",
    "mets": 5
  },
  {
    "id": "act_02050",
    "category": "Conditioning Exercise",
    "activity": "resistance training (weight lifting, free weight, nautilus or universal), power lifting or body building, vigorous effort (Taylor Code 210)",
    "mets": 6
  },
  {
    "id": "act_02052",
    "category": "Conditioning Exercise",
    "activity": "resistance (weight) training, squats , slow or explosive effort",
    "mets": 5
  },
  {
    "id": "act_02054",
    "category": "Conditioning Exercise",
    "activity": "resistance (weight) training, multiple exercises, 8-15 repetitions at varied resistance",
    "mets": 3.5
  },
  {
    "id": "act_02060",
    "category": "Conditioning Exercise",
    "activity": "health club exercise, general (Taylor Code 160)",
    "mets": 5.5
  },
  {
    "id": "act_02061",
    "category": "Conditioning Exercise",
    "activity": "health club exercise classes, general, gym/weight training combined in one visit",
    "mets": 5
  },
  {
    "id": "act_02062",
    "category": "Conditioning Exercise",
    "activity": "health club exercise, conditioning classes",
    "mets": 7.8
  },
  {
    "id": "act_02064",
    "category": "Conditioning Exercise",
    "activity": "home exercise, general",
    "mets": 3.8
  },
  {
    "id": "act_02065",
    "category": "Conditioning Exercise",
    "activity": "stair-treadmill ergometer, general",
    "mets": 9
  },
  {
    "id": "act_02068",
    "category": "Conditioning Exercise",
    "activity": "rope skipping, general",
    "mets": 12.3
  },
  {
    "id": "act_02070",
    "category": "Conditioning Exercise",
    "activity": "rowing, stationary ergometer, general, vigorous effort",
    "mets": 6
  },
  {
    "id": "act_02071",
    "category": "Conditioning Exercise",
    "activity": "rowing, stationary, general, moderate effort",
    "mets": 4.8
  },
  {
    "id": "act_02072",
    "category": "Conditioning Exercise",
    "activity": "rowing, stationary, 100 watts, moderate effort",
    "mets": 7
  },
  {
    "id": "act_02073",
    "category": "Conditioning Exercise",
    "activity": "rowing, stationary, 150 watts, vigorous effort",
    "mets": 8.5
  },
  {
    "id": "act_02074",
    "category": "Conditioning Exercise",
    "activity": "rowing, stationary, 200 watts, very vigorous effort",
    "mets": 12
  },
  {
    "id": "act_02080",
    "category": "Conditioning Exercise",
    "activity": "ski machine, general",
    "mets": 6.8
  },
  {
    "id": "act_02085",
    "category": "Conditioning Exercise",
    "activity": "slide board exercise, general",
    "mets": 11
  },
  {
    "id": "act_02090",
    "category": "Conditioning Exercise",
    "activity": "slimnastics, jazzercise",
    "mets": 6
  },
  {
    "id": "act_02101",
    "category": "Conditioning Exercise",
    "activity": "stretching, mild",
    "mets": 2.3
  },
  {
    "id": "act_02105",
    "category": "Conditioning Exercise",
    "activity": "pilates, general",
    "mets": 3
  },
  {
    "id": "act_02110",
    "category": "Conditioning Exercise",
    "activity": "teaching exercise class (e.g., aerobic, water)",
    "mets": 6.8
  },
  {
    "id": "act_02112",
    "category": "Conditioning Exercise",
    "activity": "therapeutic exercise ball, Fitball exercise",
    "mets": 2.8
  },
  {
    "id": "act_02115",
    "category": "Conditioning Exercise",
    "activity": "upper body exercise, arm ergometer",
    "mets": 2.8
  },
  {
    "id": "act_02117",
    "category": "Conditioning Exercise",
    "activity": "upper body exercise, stationary bicycle - Airdyne (arms only) 40 rpm, moderate",
    "mets": 4.3
  },
  {
    "id": "act_02120",
    "category": "Conditioning Exercise",
    "activity": "water aerobics, water calisthenics, water exercise",
    "mets": 5.3
  },
  {
    "id": "act_02135",
    "category": "Conditioning Exercise",
    "activity": "whirlpool, sitting",
    "mets": 1.3
  },
  {
    "id": "act_02140",
    "category": "Conditioning Exercise",
    "activity": "video exercise workouts, TV conditioning programs (e.g., yoga, stretching), light effort",
    "mets": 2.3
  },
  {
    "id": "act_02143",
    "category": "Conditioning Exercise",
    "activity": "video exercise workouts, TV conditioning programs (e.g., cardio-resistance), moderate effort",
    "mets": 4
  },
  {
    "id": "act_02146",
    "category": "Conditioning Exercise",
    "activity": "video exercise workouts, TV conditioning programs (e.g., cardio-resistance), vigorous effort",
    "mets": 6
  },
  {
    "id": "act_02150",
    "category": "Conditioning Exercise",
    "activity": "yoga, Hatha",
    "mets": 2.5
  },
  {
    "id": "act_02160",
    "category": "Conditioning Exercise",
    "activity": "yoga, Power",
    "mets": 4
  },
  {
    "id": "act_02170",
    "category": "Conditioning Exercise",
    "activity": "yoga, Nadisodhana",
    "mets": 2
  },
  {
    "id": "act_02180",
    "category": "Conditioning Exercise",
    "activity": "yoga, Surya Namaskar",
    "mets": 3.3
  },
  {
    "id": "act_02200",
    "category": "Conditioning Exercise",
    "activity": "native New Zealander physical activities (e.g., Haka Powhiri, Moteatea, Waita Tira, Whakawatea, etc.), general, moderate effort",
    "mets": 5.3
  },
  {
    "id": "act_02205",
    "category": "Conditioning Exercise",
    "activity": "native New Zealander physical activities (e.g., Haka, Taiahab), general, vigorous effort",
    "mets": 6.8
  },
  {
    "id": "act_03010",
    "category": "Dancing",
    "activity": "ballet, modern, or jazz, general, rehearsal or class",
    "mets": 5
  },
  {
    "id": "act_03012",
    "category": "Dancing",
    "activity": "ballet, modern, or jazz, performance, vigorous effort",
    "mets": 6.8
  },
  {
    "id": "act_03014",
    "category": "Dancing",
    "activity": "tap",
    "mets": 4.8
  },
  {
    "id": "act_03015",
    "category": "Dancing",
    "activity": "aerobic, general",
    "mets": 7.3
  },
  {
    "id": "act_03016",
    "category": "Dancing",
    "activity": "aerobic, step, with 6 - 8 inch step",
    "mets": 7.5
  },
  {
    "id": "act_03017",
    "category": "Dancing",
    "activity": "aerobic, step, with 10 - 12 inch step",
    "mets": 9.5
  },
  {
    "id": "act_03018",
    "category": "Dancing",
    "activity": "aerobic, step, with 4-inch step",
    "mets": 5.5
  },
  {
    "id": "act_03019",
    "category": "Dancing",
    "activity": "bench step class, general",
    "mets": 8.5
  },
  {
    "id": "act_03020",
    "category": "Dancing",
    "activity": "aerobic, low impact",
    "mets": 5
  },
  {
    "id": "act_03021",
    "category": "Dancing",
    "activity": "aerobic, high impact",
    "mets": 7.3
  },
  {
    "id": "act_03022",
    "category": "Dancing",
    "activity": "aerobic dance wearing 10-15 lb weights",
    "mets": 10
  },
  {
    "id": "act_03025",
    "category": "Dancing",
    "activity": "ethnic or cultural dancing (e.g., Greek, Middle Eastern, hula, salsa, merengue, bamba y plena, flamenco, belly, and swing)",
    "mets": 4.5
  },
  {
    "id": "act_03030",
    "category": "Dancing",
    "activity": "ballroom, fast (Taylor Code 125)",
    "mets": 5.5
  },
  {
    "id": "act_03031",
    "category": "Dancing",
    "activity": "general dancing (e.g., disco, folk, Irish step dancing, line dancing, polka, contra, country)",
    "mets": 7.8
  },
  {
    "id": "act_03038",
    "category": "Dancing",
    "activity": "ballroom dancing, competitive, general",
    "mets": 11.3
  },
  {
    "id": "act_03040",
    "category": "Dancing",
    "activity": "ballroom, slow (e.g., waltz, foxtrot, slow dancing, samba, tango, 19th century dance, mambo, cha cha)",
    "mets": 3
  },
  {
    "id": "act_03050",
    "category": "Dancing",
    "activity": "Anishinaabe Jingle Dancing",
    "mets": 5.5
  },
  {
    "id": "act_03060",
    "category": "Dancing",
    "activity": "Caribbean dance (Abakua, Beguine, Bellair, Bongo, Brukin's, Caribbean Quadrills, Dinki Mini, Gere, Gumbay, Ibo, Jonkonnu, Kumina, Oreisha, Jambu)",
    "mets": 3.5
  },
  {
    "id": "act_04001",
    "category": "Fishing And Hunting",
    "activity": "fishing, general",
    "mets": 3.5
  },
  {
    "id": "act_04005",
    "category": "Fishing And Hunting",
    "activity": "fishing, crab fishing",
    "mets": 4.5
  },
  {
    "id": "act_04007",
    "category": "Fishing And Hunting",
    "activity": "fishing, catching fish with hands",
    "mets": 4
  },
  {
    "id": "act_04010",
    "category": "Fishing And Hunting",
    "activity": "fishing related, digging worms, with shovel",
    "mets": 4.3
  },
  {
    "id": "act_04020",
    "category": "Fishing And Hunting",
    "activity": "fishing from river bank and walking",
    "mets": 4
  },
  {
    "id": "act_04030",
    "category": "Fishing And Hunting",
    "activity": "fishing from boat or canoe, sitting",
    "mets": 2
  },
  {
    "id": "act_04040",
    "category": "Fishing And Hunting",
    "activity": "fishing from river bank, standing (Taylor Code 660)",
    "mets": 3.5
  },
  {
    "id": "act_04050",
    "category": "Fishing And Hunting",
    "activity": "fishing in stream, in waders (Taylor Code 670)",
    "mets": 6
  },
  {
    "id": "act_04060",
    "category": "Fishing And Hunting",
    "activity": "fishing, ice, sitting",
    "mets": 2
  },
  {
    "id": "act_04061",
    "category": "Fishing And Hunting",
    "activity": "fishing, jog or line, standing, general",
    "mets": 1.8
  },
  {
    "id": "act_04062",
    "category": "Fishing And Hunting",
    "activity": "fishing, dip net, setting net and retrieving fish, general",
    "mets": 3.5
  },
  {
    "id": "act_04063",
    "category": "Fishing And Hunting",
    "activity": "fishing, set net, setting net and retrieving fish, general",
    "mets": 3.8
  },
  {
    "id": "act_04064",
    "category": "Fishing And Hunting",
    "activity": "fishing, fishing wheel, setting net and retrieving fish, general",
    "mets": 3
  },
  {
    "id": "act_04065",
    "category": "Fishing And Hunting",
    "activity": "fishing with a spear, standing",
    "mets": 2.3
  },
  {
    "id": "act_04070",
    "category": "Fishing And Hunting",
    "activity": "hunting, bow and arrow, or crossbow",
    "mets": 2.5
  },
  {
    "id": "act_04080",
    "category": "Fishing And Hunting",
    "activity": "hunting, deer, elk, large game (Taylor Code 170)",
    "mets": 6
  },
  {
    "id": "act_04081",
    "category": "Fishing And Hunting",
    "activity": "hunting large game, dragging carcass",
    "mets": 11.3
  },
  {
    "id": "act_04083",
    "category": "Fishing And Hunting",
    "activity": "hunting large marine animals",
    "mets": 4
  },
  {
    "id": "act_04085",
    "category": "Fishing And Hunting",
    "activity": "hunting large game, from a hunting stand, limited walking",
    "mets": 2.5
  },
  {
    "id": "act_04086",
    "category": "Fishing And Hunting",
    "activity": "hunting large game from a car, plane, or boat",
    "mets": 2
  },
  {
    "id": "act_04090",
    "category": "Fishing And Hunting",
    "activity": "hunting, duck, wading",
    "mets": 2.5
  },
  {
    "id": "act_04095",
    "category": "Fishing And Hunting",
    "activity": "hunting, flying fox, squirrel",
    "mets": 3
  },
  {
    "id": "act_04100",
    "category": "Fishing And Hunting",
    "activity": "hunting, general",
    "mets": 5
  },
  {
    "id": "act_04110",
    "category": "Fishing And Hunting",
    "activity": "hunting, pheasants or grouse (Taylor Code 680)",
    "mets": 6
  },
  {
    "id": "act_04115",
    "category": "Fishing And Hunting",
    "activity": "hunting, birds",
    "mets": 3.3
  },
  {
    "id": "act_04120",
    "category": "Fishing And Hunting",
    "activity": "hunting, rabbit, squirrel, prairie chick, raccoon, small game (Taylor Code 690)",
    "mets": 5
  },
  {
    "id": "act_04123",
    "category": "Fishing And Hunting",
    "activity": "hunting, pigs, wild",
    "mets": 3.3
  },
  {
    "id": "act_04124",
    "category": "Fishing And Hunting",
    "activity": "trapping game, general",
    "mets": 2
  },
  {
    "id": "act_04125",
    "category": "Fishing And Hunting",
    "activity": "hunting, hiking with hunting gear",
    "mets": 9.5
  },
  {
    "id": "act_04130",
    "category": "Fishing And Hunting",
    "activity": "pistol shooting or trap shooting, standing",
    "mets": 2.5
  },
  {
    "id": "act_04140",
    "category": "Fishing And Hunting",
    "activity": "rifle exercises, shooting, lying down",
    "mets": 2.3
  },
  {
    "id": "act_04145",
    "category": "Fishing And Hunting",
    "activity": "rifle exercises, shooting, kneeling or standing",
    "mets": 2.5
  },
  {
    "id": "act_05010",
    "category": "Home Activities",
    "activity": "cleaning, sweeping carpet or floors, general",
    "mets": 3.3
  },
  {
    "id": "act_05011",
    "category": "Home Activities",
    "activity": "cleaning, sweeping, slow, light effort",
    "mets": 2.3
  },
  {
    "id": "act_05012",
    "category": "Home Activities",
    "activity": "cleaning, sweeping, slow, moderate effort",
    "mets": 3.8
  },
  {
    "id": "act_05020",
    "category": "Home Activities",
    "activity": "cleaning, heavy or major (e.g. wash car, wash windows, clean garage), moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05021",
    "category": "Home Activities",
    "activity": "cleaning, mopping, standing, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05022",
    "category": "Home Activities",
    "activity": "cleaning windows, washing windows, general",
    "mets": 3.2
  },
  {
    "id": "act_05023",
    "category": "Home Activities",
    "activity": "mopping, standing, light effort",
    "mets": 2.5
  },
  {
    "id": "act_05024",
    "category": "Home Activities",
    "activity": "polishing floors, standing, walking slowly, using electric polishing machine",
    "mets": 4.5
  },
  {
    "id": "act_05025",
    "category": "Home Activities",
    "activity": "multiple household tasks all at once, light effort",
    "mets": 2.8
  },
  {
    "id": "act_05026",
    "category": "Home Activities",
    "activity": "multiple household tasks all at once, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05027",
    "category": "Home Activities",
    "activity": "multiple household tasks all at once, vigorous effort",
    "mets": 4.3
  },
  {
    "id": "act_05030",
    "category": "Home Activities",
    "activity": "cleaning, house or cabin, general, moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_05032",
    "category": "Home Activities",
    "activity": "dusting or polishing furniture, general",
    "mets": 2.3
  },
  {
    "id": "act_05035",
    "category": "Home Activities",
    "activity": "kitchen activity, general, (e.g., cooking, washing dishes, cleaning up), moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_05040",
    "category": "Home Activities",
    "activity": "cleaning, general (straightening up, changing linen, carrying out trash, light effort",
    "mets": 2.5
  },
  {
    "id": "act_05041",
    "category": "Home Activities",
    "activity": "wash dishes, standing or in general (not broken into stand/walk components)",
    "mets": 1.8
  },
  {
    "id": "act_05042",
    "category": "Home Activities",
    "activity": "wash dishes, clearing dishes from table, walking, light effort",
    "mets": 2.5
  },
  {
    "id": "act_05043",
    "category": "Home Activities",
    "activity": "vacuuming, general, moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_05044",
    "category": "Home Activities",
    "activity": "butchering animals, small",
    "mets": 3
  },
  {
    "id": "act_05045",
    "category": "Home Activities",
    "activity": "butchering animal, large, vigorous effort",
    "mets": 6
  },
  {
    "id": "act_05046",
    "category": "Home Activities",
    "activity": "cutting and smoking fish, drying fish or meat",
    "mets": 2.3
  },
  {
    "id": "act_05048",
    "category": "Home Activities",
    "activity": "tanning hides, general",
    "mets": 4
  },
  {
    "id": "act_05049",
    "category": "Home Activities",
    "activity": "cooking or food preparation, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05050",
    "category": "Home Activities",
    "activity": "cooking or food preparation - standing or sitting or in general (not broken into stand/walk components), manual appliances, light effort",
    "mets": 2
  },
  {
    "id": "act_05051",
    "category": "Home Activities",
    "activity": "serving food, setting table, implied walking or standing",
    "mets": 2.5
  },
  {
    "id": "act_05052",
    "category": "Home Activities",
    "activity": "cooking or food preparation, walking",
    "mets": 2.5
  },
  {
    "id": "act_05053",
    "category": "Home Activities",
    "activity": "feeding household animals",
    "mets": 2.5
  },
  {
    "id": "act_05055",
    "category": "Home Activities",
    "activity": "putting away groceries (e.g. carrying groceries, shopping without a grocery cart), carrying packages",
    "mets": 2.5
  },
  {
    "id": "act_05056",
    "category": "Home Activities",
    "activity": "carrying groceries upstairs",
    "mets": 7.5
  },
  {
    "id": "act_05057",
    "category": "Home Activities",
    "activity": "cooking Indian bread on an outside stove",
    "mets": 3
  },
  {
    "id": "act_05060",
    "category": "Home Activities",
    "activity": "food shopping with or without a grocery cart, standing or walking",
    "mets": 2.3
  },
  {
    "id": "act_05065",
    "category": "Home Activities",
    "activity": "non-food shopping, with or without a cart, standing or walking",
    "mets": 2.3
  },
  {
    "id": "act_05070",
    "category": "Home Activities",
    "activity": "ironing",
    "mets": 1.8
  },
  {
    "id": "act_05080",
    "category": "Home Activities",
    "activity": "knitting, sewing, light effort, wrapping presents, sitting",
    "mets": 1.3
  },
  {
    "id": "act_05082",
    "category": "Home Activities",
    "activity": "sewing with a machine",
    "mets": 2.8
  },
  {
    "id": "act_05090",
    "category": "Home Activities",
    "activity": "laundry, fold or hang clothes, put clothes in washer or dryer, packing suitcase, washing clothes by hand, implied standing, light effort",
    "mets": 2
  },
  {
    "id": "act_05092",
    "category": "Home Activities",
    "activity": "laundry, hanging wash, washing clothes by hand, moderate effort",
    "mets": 4
  },
  {
    "id": "act_05095",
    "category": "Home Activities",
    "activity": "laundry, putting away clothes, gathering clothes to pack, putting away laundry, implied walking",
    "mets": 2.3
  },
  {
    "id": "act_05100",
    "category": "Home Activities",
    "activity": "making bed, changing linens",
    "mets": 3.3
  },
  {
    "id": "act_05110",
    "category": "Home Activities",
    "activity": "maple syruping/sugar bushing (including carrying buckets, carrying wood)",
    "mets": 5
  },
  {
    "id": "act_05120",
    "category": "Home Activities",
    "activity": "moving furniture, household items, carrying boxes",
    "mets": 5.8
  },
  {
    "id": "act_05121",
    "category": "Home Activities",
    "activity": "moving, lifting light loads",
    "mets": 5
  },
  {
    "id": "act_05125",
    "category": "Home Activities",
    "activity": "organizing room",
    "mets": 4.8
  },
  {
    "id": "act_05130",
    "category": "Home Activities",
    "activity": "scrubbing floors, on hands and knees, scrubbing bathroom, bathtub, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05131",
    "category": "Home Activities",
    "activity": "scrubbing floors, on hands and knees, scrubbing bathroom, bathtub, light effort",
    "mets": 2
  },
  {
    "id": "act_05132",
    "category": "Home Activities",
    "activity": "scrubbing floors, on hands and knees, scrubbing bathroom, bathtub, vigorous effort",
    "mets": 6.5
  },
  {
    "id": "act_05140",
    "category": "Home Activities",
    "activity": "sweeping garage, sidewalk or outside of house",
    "mets": 4
  },
  {
    "id": "act_05146",
    "category": "Home Activities",
    "activity": "standing, packing/unpacking boxes, occasional lifting of lightweight household items, loading or unloading items in car, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_05147",
    "category": "Home Activities",
    "activity": "implied walking, putting away household items, moderate effort",
    "mets": 3
  },
  {
    "id": "act_05148",
    "category": "Home Activities",
    "activity": "watering plants",
    "mets": 2.5
  },
  {
    "id": "act_05149",
    "category": "Home Activities",
    "activity": "building a fire inside",
    "mets": 2.5
  },
  {
    "id": "act_05150",
    "category": "Home Activities",
    "activity": "moving household items upstairs, carrying boxes or furniture",
    "mets": 9
  },
  {
    "id": "act_05160",
    "category": "Home Activities",
    "activity": "standing, light effort tasks (pump gas, change light bulb, etc.)",
    "mets": 2
  },
  {
    "id": "act_05165",
    "category": "Home Activities",
    "activity": "walking, moderate effort tasks, non-cleaning (readying to leave, shut/lock doors, close windows, etc.)",
    "mets": 3.5
  },
  {
    "id": "act_05170",
    "category": "Home Activities",
    "activity": "sitting, playing with child(ren), light effort, only active periods",
    "mets": 2.2
  },
  {
    "id": "act_05171",
    "category": "Home Activities",
    "activity": "standing, playing with child(ren) light effort, only active periods",
    "mets": 2.8
  },
  {
    "id": "act_05175",
    "category": "Home Activities",
    "activity": "walking/running, playing with child(ren), moderate effort, only active periods",
    "mets": 3.5
  },
  {
    "id": "act_05180",
    "category": "Home Activities",
    "activity": "walking/running, playing with child(ren), vigorous effort, only active periods",
    "mets": 5.8
  },
  {
    "id": "act_05181",
    "category": "Home Activities",
    "activity": "walking and carrying small child, child weighing 15 lbs or more",
    "mets": 3
  },
  {
    "id": "act_05182",
    "category": "Home Activities",
    "activity": "walking and carrying small child, child weighing less than 15 lbs",
    "mets": 2.3
  },
  {
    "id": "act_05183",
    "category": "Home Activities",
    "activity": "standing, holding child",
    "mets": 2
  },
  {
    "id": "act_05184",
    "category": "Home Activities",
    "activity": "child care, infant, general",
    "mets": 2.5
  },
  {
    "id": "act_05185",
    "category": "Home Activities",
    "activity": "child care, sitting/kneeling (e.g., dressing, bathing, grooming, feeding, occasional lifting of child), light effort, general",
    "mets": 2
  },
  {
    "id": "act_05186",
    "category": "Home Activities",
    "activity": "child care, standing (e.g., dressing, bathing, grooming, feeding, occasional lifting of child), moderate effort",
    "mets": 3
  },
  {
    "id": "act_05188",
    "category": "Home Activities",
    "activity": "reclining with baby",
    "mets": 1.5
  },
  {
    "id": "act_05189",
    "category": "Home Activities",
    "activity": "breastfeeding, sitting or reclining",
    "mets": 2
  },
  {
    "id": "act_05190",
    "category": "Home Activities",
    "activity": "sit, playing with animals, light effort, only active periods",
    "mets": 2.5
  },
  {
    "id": "act_05191",
    "category": "Home Activities",
    "activity": "stand, playing with animals, light effort, only active periods",
    "mets": 2.8
  },
  {
    "id": "act_05192",
    "category": "Home Activities",
    "activity": "walk/run, playing with animals, general, light effort, only active periods",
    "mets": 3
  },
  {
    "id": "act_05193",
    "category": "Home Activities",
    "activity": "walk/run, playing with animals, moderate effort, only active periods",
    "mets": 4
  },
  {
    "id": "act_05194",
    "category": "Home Activities",
    "activity": "walk/run, playing with animals, vigorous effort, only active periods",
    "mets": 5
  },
  {
    "id": "act_05195",
    "category": "Home Activities",
    "activity": "standing, bathing dog",
    "mets": 3.5
  },
  {
    "id": "act_05197",
    "category": "Home Activities",
    "activity": "animal care, household animals, general",
    "mets": 2.3
  },
  {
    "id": "act_05200",
    "category": "Home Activities",
    "activity": "elder care, disabled adult, bathing, dressing, moving into and out of bed, only active periods",
    "mets": 4
  },
  {
    "id": "act_05205",
    "category": "Home Activities",
    "activity": "elder care, disabled adult, feeding, combing hair, light effort, only active periods",
    "mets": 2.3
  },
  {
    "id": "act_06010",
    "category": "Home Repair",
    "activity": "airplane repair",
    "mets": 3
  },
  {
    "id": "act_06020",
    "category": "Home Repair",
    "activity": "automobile body work",
    "mets": 4
  },
  {
    "id": "act_06030",
    "category": "Home Repair",
    "activity": "automobile repair, light or moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_06040",
    "category": "Home Repair",
    "activity": "carpentry, general, workshop (Taylor Code 620)",
    "mets": 3
  },
  {
    "id": "act_06050",
    "category": "Home Repair",
    "activity": "carpentry, outside house, installing rain gutters (Taylor Code 640),carpentry, outside house, building a fence",
    "mets": 6
  },
  {
    "id": "act_06052",
    "category": "Home Repair",
    "activity": "carpentry, outside house, building a fence",
    "mets": 3.8
  },
  {
    "id": "act_06060",
    "category": "Home Repair",
    "activity": "carpentry, finishing or refinishing cabinets or furniture",
    "mets": 3.3
  },
  {
    "id": "act_06070",
    "category": "Home Repair",
    "activity": "carpentry, sawing hardwood",
    "mets": 6
  },
  {
    "id": "act_06072",
    "category": "Home Repair",
    "activity": "carpentry, home remodeling tasks, moderate effort",
    "mets": 4
  },
  {
    "id": "act_06074",
    "category": "Home Repair",
    "activity": "carpentry, home remodeling tasks, light effort",
    "mets": 2.3
  },
  {
    "id": "act_06080",
    "category": "Home Repair",
    "activity": "caulking, chinking log cabin",
    "mets": 5
  },
  {
    "id": "act_06090",
    "category": "Home Repair",
    "activity": "caulking, except log cabin",
    "mets": 4.5
  },
  {
    "id": "act_06100",
    "category": "Home Repair",
    "activity": "cleaning gutters",
    "mets": 5
  },
  {
    "id": "act_06110",
    "category": "Home Repair",
    "activity": "excavating garage",
    "mets": 5
  },
  {
    "id": "act_06120",
    "category": "Home Repair",
    "activity": "hanging storm windows",
    "mets": 5
  },
  {
    "id": "act_06122",
    "category": "Home Repair",
    "activity": "hanging sheet rock inside house",
    "mets": 5
  },
  {
    "id": "act_06124",
    "category": "Home Repair",
    "activity": "hammering nails",
    "mets": 3
  },
  {
    "id": "act_06126",
    "category": "Home Repair",
    "activity": "home repair, general, light effort",
    "mets": 2.5
  },
  {
    "id": "act_06127",
    "category": "Home Repair",
    "activity": "home repair, general, moderate effort",
    "mets": 4.5
  },
  {
    "id": "act_06128",
    "category": "Home Repair",
    "activity": "home repair, general, vigorous effort",
    "mets": 6
  },
  {
    "id": "act_06130",
    "category": "Home Repair",
    "activity": "laying or removing carpet",
    "mets": 4.5
  },
  {
    "id": "act_06140",
    "category": "Home Repair",
    "activity": "laying tile or linoleum,repairing appliances",
    "mets": 3.8
  },
  {
    "id": "act_06144",
    "category": "Home Repair",
    "activity": "repairing appliances",
    "mets": 3
  },
  {
    "id": "act_06150",
    "category": "Home Repair",
    "activity": "painting, outside home (Taylor Code 650)",
    "mets": 5
  },
  {
    "id": "act_06160",
    "category": "Home Repair",
    "activity": "painting inside house,wallpapering, scraping paint",
    "mets": 3.3
  },
  {
    "id": "act_06165",
    "category": "Home Repair",
    "activity": "painting, (Taylor Code 630)",
    "mets": 4.5
  },
  {
    "id": "act_06167",
    "category": "Home Repair",
    "activity": "plumbing, general",
    "mets": 3
  },
  {
    "id": "act_06170",
    "category": "Home Repair",
    "activity": "put on and removal of tarp - sailboat",
    "mets": 3
  },
  {
    "id": "act_06180",
    "category": "Home Repair",
    "activity": "roofing",
    "mets": 6
  },
  {
    "id": "act_06190",
    "category": "Home Repair",
    "activity": "sanding floors with a power sander",
    "mets": 4.5
  },
  {
    "id": "act_06200",
    "category": "Home Repair",
    "activity": "scraping and painting sailboat or powerboat",
    "mets": 4.5
  },
  {
    "id": "act_06205",
    "category": "Home Repair",
    "activity": "sharpening tools",
    "mets": 2
  },
  {
    "id": "act_06210",
    "category": "Home Repair",
    "activity": "spreading dirt with a shovel",
    "mets": 5
  },
  {
    "id": "act_06220",
    "category": "Home Repair",
    "activity": "washing and waxing hull of sailboat or airplane",
    "mets": 4.5
  },
  {
    "id": "act_06225",
    "category": "Home Repair",
    "activity": "washing and waxing car",
    "mets": 2
  },
  {
    "id": "act_06230",
    "category": "Home Repair",
    "activity": "washing fence, painting fence, moderate effort",
    "mets": 4.5
  },
  {
    "id": "act_06240",
    "category": "Home Repair",
    "activity": "wiring, tapping-splicing",
    "mets": 3.3
  },
  {
    "id": "act_07010",
    "category": "Inactivity",
    "activity": "quiet/light lying quietly and watching television",
    "mets": 1
  },
  {
    "id": "act_07011",
    "category": "Inactivity",
    "activity": "quiet/light lying quietly, doing nothing, lying in bed awake, listening to music (not talking or reading)",
    "mets": 1.3
  },
  {
    "id": "act_07020",
    "category": "Inactivity",
    "activity": "quiet/light sitting quietly and watching television",
    "mets": 1.3
  },
  {
    "id": "act_07021",
    "category": "Inactivity",
    "activity": "quiet/light sitting quietly, general",
    "mets": 1.3
  },
  {
    "id": "act_07022",
    "category": "Inactivity",
    "activity": "quiet/light sitting quietly, fidgeting, general, fidgeting hands",
    "mets": 1.5
  },
  {
    "id": "act_07023",
    "category": "Inactivity",
    "activity": "quiet/light sitting, fidgeting feet",
    "mets": 1.8
  },
  {
    "id": "act_07024",
    "category": "Inactivity",
    "activity": "quiet/light sitting, smoking",
    "mets": 1.3
  },
  {
    "id": "act_07025",
    "category": "Inactivity",
    "activity": "quiet/light sitting, listening to music (not talking or reading) or watching a movie in a theater",
    "mets": 1.5
  },
  {
    "id": "act_07026",
    "category": "Inactivity",
    "activity": "quiet/light sitting at a desk, resting head in hands",
    "mets": 1.3
  },
  {
    "id": "act_07030",
    "category": "Inactivity",
    "activity": "quiet/light sleeping",
    "mets": 1
  },
  {
    "id": "act_07040",
    "category": "Inactivity",
    "activity": "quiet/light standing quietly, standing in a line",
    "mets": 1.3
  },
  {
    "id": "act_07041",
    "category": "Inactivity",
    "activity": "quiet/light standing, fidgeting",
    "mets": 1.8
  },
  {
    "id": "act_07050",
    "category": "Inactivity",
    "activity": "quiet/light reclining, writing",
    "mets": 1.3
  },
  {
    "id": "act_07060",
    "category": "Inactivity",
    "activity": "quiet/light reclining, talking or talking on phone",
    "mets": 1.3
  },
  {
    "id": "act_07070",
    "category": "Inactivity",
    "activity": "quiet/light reclining, reading",
    "mets": 1.3
  },
  {
    "id": "act_07075",
    "category": "Inactivity",
    "activity": "quiet/light meditating",
    "mets": 1
  },
  {
    "id": "act_08009",
    "category": "Lawn And Garden",
    "activity": "carrying, loading or stacking wood, loading/unloading or carrying lumber, light-to-moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_08010",
    "category": "Lawn And Garden",
    "activity": "carrying, loading or stacking wood, loading/unloading or carrying lumber",
    "mets": 5.5
  },
  {
    "id": "act_08019",
    "category": "Lawn And Garden",
    "activity": "chopping wood, splitting logs, moderate effort",
    "mets": 4.5
  },
  {
    "id": "act_08020",
    "category": "Lawn And Garden",
    "activity": "chopping wood, splitting logs, vigorous effort",
    "mets": 6.3
  },
  {
    "id": "act_08025",
    "category": "Lawn And Garden",
    "activity": "clearing light brush, thinning garden, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_08030",
    "category": "Lawn And Garden",
    "activity": "clearing brush/land, undergrowth, or ground, hauling branches, wheelbarrow chores, vigorous effort",
    "mets": 6.3
  },
  {
    "id": "act_08040",
    "category": "Lawn And Garden",
    "activity": "digging sandbox, shoveling sand",
    "mets": 5
  },
  {
    "id": "act_08045",
    "category": "Lawn And Garden",
    "activity": "digging, spading, filling garden, composting, light-to-moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_08050",
    "category": "Lawn And Garden",
    "activity": "digging, spading, filling garden, compositing, (Taylor Code 590)",
    "mets": 5
  },
  {
    "id": "act_08052",
    "category": "Lawn And Garden",
    "activity": "digging, spading, filling garden, composting, vigorous effort",
    "mets": 7.8
  },
  {
    "id": "act_08055",
    "category": "Lawn And Garden",
    "activity": "driving tractor",
    "mets": 2.8
  },
  {
    "id": "act_08057",
    "category": "Lawn And Garden",
    "activity": "felling trees, large size",
    "mets": 8.3
  },
  {
    "id": "act_08058",
    "category": "Lawn And Garden",
    "activity": "felling trees, small-medium size",
    "mets": 5.3
  },
  {
    "id": "act_08060",
    "category": "Lawn And Garden",
    "activity": "gardening with heavy power tools, tilling a garden, chain saw",
    "mets": 5.8
  },
  {
    "id": "act_08065",
    "category": "Lawn And Garden",
    "activity": "gardening, using containers, older adults > 60 years",
    "mets": 2.3
  },
  {
    "id": "act_08070",
    "category": "Lawn And Garden",
    "activity": "irrigation channels, opening and closing ports",
    "mets": 4
  },
  {
    "id": "act_08080",
    "category": "Lawn And Garden",
    "activity": "laying crushed rock",
    "mets": 6.3
  },
  {
    "id": "act_08090",
    "category": "Lawn And Garden",
    "activity": "laying sod",
    "mets": 5
  },
  {
    "id": "act_08095",
    "category": "Lawn And Garden",
    "activity": "mowing lawn, general",
    "mets": 5.5
  },
  {
    "id": "act_08100",
    "category": "Lawn And Garden",
    "activity": "mowing lawn, riding mower (Taylor Code 550)",
    "mets": 2.5
  },
  {
    "id": "act_08110",
    "category": "Lawn And Garden",
    "activity": "mowing lawn, walk, hand mower (Taylor Code 570)",
    "mets": 6
  },
  {
    "id": "act_08120",
    "category": "Lawn And Garden",
    "activity": "mowing lawn, walk, power mower, moderate or vigorous effort",
    "mets": 5
  },
  {
    "id": "act_08125",
    "category": "Lawn And Garden",
    "activity": "mowing lawn, power mower, light or moderate effort (Taylor Code 590)",
    "mets": 4.5
  },
  {
    "id": "act_08130",
    "category": "Lawn And Garden",
    "activity": "operating snow blower, walking",
    "mets": 2.5
  },
  {
    "id": "act_08135",
    "category": "Lawn And Garden",
    "activity": "planting, potting, transplanting seedlings or plants, light effort",
    "mets": 2
  },
  {
    "id": "act_08140",
    "category": "Lawn And Garden",
    "activity": "planting seedlings, shrub, stooping, moderate effort",
    "mets": 4.3
  },
  {
    "id": "act_08145",
    "category": "Lawn And Garden",
    "activity": "planting crops or garden, stooping, moderate effort",
    "mets": 4.3
  },
  {
    "id": "act_08150",
    "category": "Lawn And Garden",
    "activity": "planting trees",
    "mets": 4.5
  },
  {
    "id": "act_08160",
    "category": "Lawn And Garden",
    "activity": "raking lawn or leaves, moderate effort",
    "mets": 3.8
  },
  {
    "id": "act_08165",
    "category": "Lawn And Garden",
    "activity": "raking lawn (Taylor Code 600)",
    "mets": 4
  },
  {
    "id": "act_08170",
    "category": "Lawn And Garden",
    "activity": "raking roof with snow rake",
    "mets": 4
  },
  {
    "id": "act_08180",
    "category": "Lawn And Garden",
    "activity": "riding snow blower",
    "mets": 3
  },
  {
    "id": "act_08190",
    "category": "Lawn And Garden",
    "activity": "sacking grass, leaves",
    "mets": 4
  },
  {
    "id": "act_08192",
    "category": "Lawn And Garden",
    "activity": "shoveling dirt or mud",
    "mets": 5.5
  },
  {
    "id": "act_08195",
    "category": "Lawn And Garden",
    "activity": "shoveling snow, by hand, moderate effort",
    "mets": 5.3
  },
  {
    "id": "act_08200",
    "category": "Lawn And Garden",
    "activity": "shovelling snow, by hand (Taylor Code 610)",
    "mets": 6
  },
  {
    "id": "act_08202",
    "category": "Lawn And Garden",
    "activity": "shoveling snow, by hand, vigorous effort",
    "mets": 7.5
  },
  {
    "id": "act_08210",
    "category": "Lawn And Garden",
    "activity": "trimming shrubs or trees, manual cutter",
    "mets": 4
  },
  {
    "id": "act_08215",
    "category": "Lawn And Garden",
    "activity": "trimming shrubs or trees, power cutter, using leaf blower, edge, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_08220",
    "category": "Lawn And Garden",
    "activity": "walking, applying fertilizer or seeding a lawn, push applicator",
    "mets": 3
  },
  {
    "id": "act_08230",
    "category": "Lawn And Garden",
    "activity": "watering lawn or garden, standing or walking",
    "mets": 1.5
  },
  {
    "id": "act_08239",
    "category": "Lawn And Garden",
    "activity": "weeding, cultivating garden, light-to-moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_08240",
    "category": "Lawn And Garden",
    "activity": "weeding, cultivating garden (Taylor Code 580)",
    "mets": 4.5
  },
  {
    "id": "act_08241",
    "category": "Lawn And Garden",
    "activity": "weeding, cultivating garden, using a hoe, moderate-to-vigorous effort",
    "mets": 5
  },
  {
    "id": "act_08245",
    "category": "Lawn And Garden",
    "activity": "gardening, general, moderate effort",
    "mets": 3.8
  },
  {
    "id": "act_08246",
    "category": "Lawn And Garden",
    "activity": "picking fruit off trees, picking fruits/vegetables, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_08248",
    "category": "Lawn And Garden",
    "activity": "picking fruit off trees, gleaning fruits, picking fruits/vegetables, climbing ladder to pick fruit, vigorous effort",
    "mets": 4.5
  },
  {
    "id": "act_08250",
    "category": "Lawn And Garden",
    "activity": "implied walking/standing - picking up yard, light, picking flowers or vegetables",
    "mets": 3.3
  },
  {
    "id": "act_08251",
    "category": "Lawn And Garden",
    "activity": "walking, gathering gardening tools",
    "mets": 3
  },
  {
    "id": "act_08255",
    "category": "Lawn And Garden",
    "activity": "wheelbarrow, pushing garden cart or wheelbarrow",
    "mets": 5.5
  },
  {
    "id": "act_08260",
    "category": "Lawn And Garden",
    "activity": "yard work, general, light effort",
    "mets": 3
  },
  {
    "id": "act_08261",
    "category": "Lawn And Garden",
    "activity": "yard work, general, moderate effort",
    "mets": 4
  },
  {
    "id": "act_08262",
    "category": "Lawn And Garden",
    "activity": "yard work, general, vigorous effort",
    "mets": 6
  },
  {
    "id": "act_09000",
    "category": "Miscellaneous",
    "activity": "board game playing, sitting",
    "mets": 1.5
  },
  {
    "id": "act_09005",
    "category": "Miscellaneous",
    "activity": "casino gambling, standing",
    "mets": 2.5
  },
  {
    "id": "act_09010",
    "category": "Miscellaneous",
    "activity": "card playing, sitting",
    "mets": 1.5
  },
  {
    "id": "act_09013",
    "category": "Miscellaneous",
    "activity": "chess game, sitting",
    "mets": 1.5
  },
  {
    "id": "act_09015",
    "category": "Miscellaneous",
    "activity": "copying documents, standing",
    "mets": 1.5
  },
  {
    "id": "act_09020",
    "category": "Miscellaneous",
    "activity": "drawing, writing, painting, standing",
    "mets": 1.8
  },
  {
    "id": "act_09025",
    "category": "Miscellaneous",
    "activity": "laughing, sitting",
    "mets": 1
  },
  {
    "id": "act_09030",
    "category": "Miscellaneous",
    "activity": "sitting, reading, book, newspaper, etc.",
    "mets": 1.3
  },
  {
    "id": "act_09040",
    "category": "Miscellaneous",
    "activity": "sitting, writing, desk work, typing",
    "mets": 1.3
  },
  {
    "id": "act_09045",
    "category": "Miscellaneous",
    "activity": "sitting, playing traditional video game, computer game",
    "mets": 1
  },
  {
    "id": "act_09050",
    "category": "Miscellaneous",
    "activity": "standing, talking in person, on the phone, computer, or text messaging, light effort",
    "mets": 1.8
  },
  {
    "id": "act_09055",
    "category": "Miscellaneous",
    "activity": "sitting, talking in person, on the phone, computer, or text messaging, light effort",
    "mets": 1.5
  },
  {
    "id": "act_09060",
    "category": "Miscellaneous",
    "activity": "sitting, studying, general, including reading and/or writing, light effort",
    "mets": 1.3
  },
  {
    "id": "act_09065",
    "category": "Miscellaneous",
    "activity": "sitting, in class, general, including note-taking or class discussion",
    "mets": 1.8
  },
  {
    "id": "act_09070",
    "category": "Miscellaneous",
    "activity": "standing, reading",
    "mets": 1.8
  },
  {
    "id": "act_09071",
    "category": "Miscellaneous",
    "activity": "standing, miscellaneous",
    "mets": 2.5
  },
  {
    "id": "act_09075",
    "category": "Miscellaneous",
    "activity": "sitting, arts and crafts, carving wood, weaving, spinning wool, light effort",
    "mets": 1.8
  },
  {
    "id": "act_09080",
    "category": "Miscellaneous",
    "activity": "sitting, arts and crafts, carving wood, weaving, spinning wool, moderate effort",
    "mets": 3
  },
  {
    "id": "act_09085",
    "category": "Miscellaneous",
    "activity": "standing, arts and crafts, sand painting, carving, weaving, light effort",
    "mets": 2.5
  },
  {
    "id": "act_09090",
    "category": "Miscellaneous",
    "activity": "standing, arts and crafts, sand painting, carving, weaving, moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_09095",
    "category": "Miscellaneous",
    "activity": "standing, arts and crafts, sand painting, carving, weaving, vigorous effort",
    "mets": 3.5
  },
  {
    "id": "act_09100",
    "category": "Miscellaneous",
    "activity": "retreat/family reunion activities involving sitting, relaxing, talking, eating",
    "mets": 1.8
  },
  {
    "id": "act_09101",
    "category": "Miscellaneous",
    "activity": "retreat/family reunion activities involving playing games with children",
    "mets": 3
  },
  {
    "id": "act_09105",
    "category": "Miscellaneous",
    "activity": "touring/traveling/vacation involving riding in a vehicle",
    "mets": 2
  },
  {
    "id": "act_09106",
    "category": "Miscellaneous",
    "activity": "touring/traveling/vacation involving walking",
    "mets": 3.5
  },
  {
    "id": "act_09110",
    "category": "Miscellaneous",
    "activity": "camping involving standing, walking, sitting, light-to-moderate effort",
    "mets": 2.5
  },
  {
    "id": "act_09115",
    "category": "Miscellaneous",
    "activity": "sitting at a sporting event, spectator",
    "mets": 1.5
  },
  {
    "id": "act_10010",
    "category": "Music Playing",
    "activity": "accordion, sitting",
    "mets": 1.8
  },
  {
    "id": "act_10020",
    "category": "Music Playing",
    "activity": "cello, sitting",
    "mets": 2.3
  },
  {
    "id": "act_10030",
    "category": "Music Playing",
    "activity": "conducting orchestra, standing",
    "mets": 2.3
  },
  {
    "id": "act_10035",
    "category": "Music Playing",
    "activity": "double bass, standing",
    "mets": 2.5
  },
  {
    "id": "act_10040",
    "category": "Music Playing",
    "activity": "drums, sitting",
    "mets": 3.8
  },
  {
    "id": "act_10045",
    "category": "Music Playing",
    "activity": "drumming (e.g., bongo, conga, benbe), moderate, sitting",
    "mets": 3
  },
  {
    "id": "act_10050",
    "category": "Music Playing",
    "activity": "flute, sitting",
    "mets": 2
  },
  {
    "id": "act_10060",
    "category": "Music Playing",
    "activity": "horn, standing",
    "mets": 1.8
  },
  {
    "id": "act_10070",
    "category": "Music Playing",
    "activity": "piano, sitting",
    "mets": 2.3
  },
  {
    "id": "act_10074",
    "category": "Music Playing",
    "activity": "playing musical instruments, general",
    "mets": 2
  },
  {
    "id": "act_10077",
    "category": "Music Playing",
    "activity": "organ, sitting",
    "mets": 2
  },
  {
    "id": "act_10080",
    "category": "Music Playing",
    "activity": "trombone, standing",
    "mets": 3.5
  },
  {
    "id": "act_10090",
    "category": "Music Playing",
    "activity": "trumpet, standing",
    "mets": 1.8
  },
  {
    "id": "act_10100",
    "category": "Music Playing",
    "activity": "violin, sitting",
    "mets": 2.5
  },
  {
    "id": "act_10110",
    "category": "Music Playing",
    "activity": "woodwind, sitting",
    "mets": 1.8
  },
  {
    "id": "act_10120",
    "category": "Music Playing",
    "activity": "guitar, classical, folk, sitting",
    "mets": 2
  },
  {
    "id": "act_10125",
    "category": "Music Playing",
    "activity": "guitar, rock and roll band, standing",
    "mets": 3
  },
  {
    "id": "act_10130",
    "category": "Music Playing",
    "activity": "marching band, baton twirling, walking, moderate pace, general",
    "mets": 4
  },
  {
    "id": "act_10131",
    "category": "Music Playing",
    "activity": "marching band, playing an instrument, walking, brisk pace, general",
    "mets": 5.5
  },
  {
    "id": "act_10135",
    "category": "Music Playing",
    "activity": "marching band, drum major, walking",
    "mets": 3.5
  },
  {
    "id": "act_11003",
    "category": "Occupation",
    "activity": "active workstation, treadmill desk, walking",
    "mets": 2.3
  },
  {
    "id": "act_11006",
    "category": "Occupation",
    "activity": "airline flight attendant",
    "mets": 3
  },
  {
    "id": "act_11010",
    "category": "Occupation",
    "activity": "bakery, general, moderate effort",
    "mets": 4
  },
  {
    "id": "act_11015",
    "category": "Occupation",
    "activity": "bakery, light effort",
    "mets": 2
  },
  {
    "id": "act_11020",
    "category": "Occupation",
    "activity": "bookbinding",
    "mets": 2.3
  },
  {
    "id": "act_11030",
    "category": "Occupation",
    "activity": "building road, driving heavy machinery",
    "mets": 6
  },
  {
    "id": "act_11035",
    "category": "Occupation",
    "activity": "building road, directing traffic, standing",
    "mets": 2
  },
  {
    "id": "act_11038",
    "category": "Occupation",
    "activity": "carpentry, general, light effort",
    "mets": 2.5
  },
  {
    "id": "act_11040",
    "category": "Occupation",
    "activity": "carpentry, general, moderate effort",
    "mets": 4.3
  },
  {
    "id": "act_11042",
    "category": "Occupation",
    "activity": "carpentry, general, heavy or vigorous effort",
    "mets": 7
  },
  {
    "id": "act_11050",
    "category": "Occupation",
    "activity": "carrying heavy loads (e.g., bricks, tools)",
    "mets": 8
  },
  {
    "id": "act_11060",
    "category": "Occupation",
    "activity": "carrying moderate loads up stairs, moving boxes 25-49 lbs",
    "mets": 8
  },
  {
    "id": "act_11070",
    "category": "Occupation",
    "activity": "chambermaid, hotel housekeeper, making bed, cleaning bathroom, pushing cart",
    "mets": 4
  },
  {
    "id": "act_11080",
    "category": "Occupation",
    "activity": "coal mining, drilling coal, rock",
    "mets": 5.3
  },
  {
    "id": "act_11090",
    "category": "Occupation",
    "activity": "coal mining, erecting supports",
    "mets": 5
  },
  {
    "id": "act_11100",
    "category": "Occupation",
    "activity": "coal mining, general",
    "mets": 5.5
  },
  {
    "id": "act_11110",
    "category": "Occupation",
    "activity": "coal mining, shoveling coal",
    "mets": 6.3
  },
  {
    "id": "act_11115",
    "category": "Occupation",
    "activity": "cook, chef",
    "mets": 2.5
  },
  {
    "id": "act_11120",
    "category": "Occupation",
    "activity": "construction, outside, remodeling, new structures (e.g., roof repair, miscellaneous)",
    "mets": 4
  },
  {
    "id": "act_11125",
    "category": "Occupation",
    "activity": "custodial work, light effort (e.g., cleaning sink and toilet, dusting, vacuuming, light cleaning)",
    "mets": 2.3
  },
  {
    "id": "act_11126",
    "category": "Occupation",
    "activity": "custodial work, moderate effort (e.g., electric buffer, feathering arena floors, mopping, taking out trash, vacuuming)",
    "mets": 3.8
  },
  {
    "id": "act_11130",
    "category": "Occupation",
    "activity": "electrical work (e.g., hook up wire, tapping-splicing)",
    "mets": 3.3
  },
  {
    "id": "act_11135",
    "category": "Occupation",
    "activity": "engineer (e.g., mechanical or electrical)",
    "mets": 1.8
  },
  {
    "id": "act_11145",
    "category": "Occupation",
    "activity": "farming, vigorous effort (e.g., baling hay, cleaning barn)",
    "mets": 7.8
  },
  {
    "id": "act_11146",
    "category": "Occupation",
    "activity": "farming, moderate effort (e.g., feeding animals, chasing cattle by walking and/or horseback, spreading manure, harvesting crops)",
    "mets": 4.8
  },
  {
    "id": "act_11147",
    "category": "Occupation",
    "activity": "farming, light effort (e.g., cleaning animal sheds, preparing animal feed)",
    "mets": 2
  },
  {
    "id": "act_11170",
    "category": "Occupation",
    "activity": "farming, driving tasks (e.g., driving tractor or harvester)",
    "mets": 2.8
  },
  {
    "id": "act_11180",
    "category": "Occupation",
    "activity": "farming, feeding small animals",
    "mets": 3.5
  },
  {
    "id": "act_11190",
    "category": "Occupation",
    "activity": "farming, feeding cattle, horses",
    "mets": 4.3
  },
  {
    "id": "act_11191",
    "category": "Occupation",
    "activity": "farming, hauling water for animals, general hauling water,farming, general hauling water",
    "mets": 4.3
  },
  {
    "id": "act_11192",
    "category": "Occupation",
    "activity": "farming, taking care of animals (e.g., grooming, brushing, shearing sheep, assisting with birthing, medical care, branding), general",
    "mets": 4.5
  },
  {
    "id": "act_11195",
    "category": "Occupation",
    "activity": "farming, rice, planting, grain milling activities",
    "mets": 3.8
  },
  {
    "id": "act_11210",
    "category": "Occupation",
    "activity": "farming, milking by hand, cleaning pails, moderate effort",
    "mets": 3.5
  },
  {
    "id": "act_11220",
    "category": "Occupation",
    "activity": "farming, milking by machine, light effort",
    "mets": 1.3
  },
  {
    "id": "act_11240",
    "category": "Occupation",
    "activity": "fire fighter, general",
    "mets": 8
  },
  {
    "id": "act_11244",
    "category": "Occupation",
    "activity": "fire fighter, rescue victim, automobile accident, using pike pole",
    "mets": 6.8
  },
  {
    "id": "act_11245",
    "category": "Occupation",
    "activity": "fire fighter, raising and climbing ladder with full gear, simulated fire supression",
    "mets": 8
  },
  {
    "id": "act_11246",
    "category": "Occupation",
    "activity": "fire fighter, hauling hoses on ground, carrying/hoisting equipment, breaking down walls etc., wearing full gear",
    "mets": 9
  },
  {
    "id": "act_11247",
    "category": "Occupation",
    "activity": "fishing, commercial, light effort",
    "mets": 3.5
  },
  {
    "id": "act_11248",
    "category": "Occupation",
    "activity": "fishing, commercial, moderate effort",
    "mets": 5
  },
  {
    "id": "act_11249",
    "category": "Occupation",
    "activity": "fishing, commercial, vigorous effort",
    "mets": 7
  },
  {
    "id": "act_11250",
    "category": "Occupation",
    "activity": "forestry, ax chopping, very fast, 1.25 kg axe, 51 blows/min, extremely vigorous effort",
    "mets": 17.5
  },
  {
    "id": "act_11260",
    "category": "Occupation",
    "activity": "forestry, ax chopping, slow, 1.25 kg axe, 19 blows/min, moderate effort",
    "mets": 5
  },
  {
    "id": "act_11262",
    "category": "Occupation",
    "activity": "forestry, ax chopping, fast, 1.25 kg axe, 35 blows/min, vigorous effort",
    "mets": 8
  },
  {
    "id": "act_11264",
    "category": "Occupation",
    "activity": "forestry, moderate effort (e.g., sawing wood with power saw, weeding, hoeing)",
    "mets": 4.5
  },
  {
    "id": "act_11266",
    "category": "Occupation",
    "activity": "forestry, vigorous effort (e.g., barking, felling, or trimming trees, carrying or stacking logs, planting seeds, sawing lumber by hand)",
    "mets": 8
  },
  {
    "id": "act_11370",
    "category": "Occupation",
    "activity": "furriery",
    "mets": 4.5
  },
  {
    "id": "act_11375",
    "category": "Occupation",
    "activity": "garbage collector, walking, dumping bins into truck",
    "mets": 4
  },
  {
    "id": "act_11378",
    "category": "Occupation",
    "activity": "hairstylist (e.g., plaiting hair, manicure, make-up artist)",
    "mets": 1.8
  },
  {
    "id": "act_11380",
    "category": "Occupation",
    "activity": "horse grooming, including feeding, cleaning stalls, bathing, brushing, clipping, longeing and exercising horses",
    "mets": 7.3
  },
  {
    "id": "act_11381",
    "category": "Occupation",
    "activity": "horse, feeding, watering, cleaning stalls, implied walking and lifting loads",
    "mets": 4.3
  },
  {
    "id": "act_11390",
    "category": "Occupation",
    "activity": "horse racing, galloping",
    "mets": 7.3
  },
  {
    "id": "act_11400",
    "category": "Occupation",
    "activity": "horse racing, trotting",
    "mets": 5.8
  },
  {
    "id": "act_11410",
    "category": "Occupation",
    "activity": "horse racing, walking",
    "mets": 3.8
  },
  {
    "id": "act_11413",
    "category": "Occupation",
    "activity": "kitchen maid",
    "mets": 3
  },
  {
    "id": "act_11415",
    "category": "Occupation",
    "activity": "lawn keeper, yard work, general",
    "mets": 4
  },
  {
    "id": "act_11418",
    "category": "Occupation",
    "activity": "laundry worker",
    "mets": 3.3
  },
  {
    "id": "act_11420",
    "category": "Occupation",
    "activity": "locksmith",
    "mets": 3
  },
  {
    "id": "act_11430",
    "category": "Occupation",
    "activity": "machine tooling (e.g., machining, working sheet metal, machine fitter, operating lathe, welding) light-to-moderate effort",
    "mets": 3
  },
  {
    "id": "act_11450",
    "category": "Occupation",
    "activity": "Machine tooling, operating punch press, moderate effort",
    "mets": 5
  },
  {
    "id": "act_11472",
    "category": "Occupation",
    "activity": "manager, property",
    "mets": 1.8
  },
  {
    "id": "act_11475",
    "category": "Occupation",
    "activity": "manual or unskilled labor, general, light effort",
    "mets": 2.8
  },
  {
    "id": "act_11476",
    "category": "Occupation",
    "activity": "manual or unskilled labor, general, moderate effort",
    "mets": 4.5
  },
  {
    "id": "act_11477",
    "category": "Occupation",
    "activity": "manual or unskilled labor, general, vigorous effort",
    "mets": 6.5
  },
  {
    "id": "act_11480",
    "category": "Occupation",
    "activity": "masonry, concrete, moderate effort",
    "mets": 4.3
  },
  {
    "id": "act_11482",
    "category": "Occupation",
    "activity": "masonry, concrete, light effort",
    "mets": 2.5
  },
  {
    "id": "act_11485",
    "category": "Occupation",
    "activity": "massage therapist, standing",
    "mets": 4
  },
  {
    "id": "act_11490",
    "category": "Occupation",
    "activity": "moving, carrying or pushing heavy objects, 75 lbs or more, only active time (e.g., desks, moving van work)",
    "mets": 7.5
  },
  {
    "id": "act_11495",
    "category": "Occupation",
    "activity": "skindiving or SCUBA diving as a frogman, Navy Seal",
    "mets": 12
  },
  {
    "id": "act_11500",
    "category": "Occupation",
    "activity": "operating heavy duty equipment, automated, not driving",
    "mets": 2.5
  },
  {
    "id": "act_11510",
    "category": "Occupation",
    "activity": "orange grove work, picking fruit",
    "mets": 4.5
  },
  {
    "id": "act_11514",
    "category": "Occupation",
    "activity": "painting,house, furniture, moderate effort",
    "mets": 3.3
  },
  {
    "id": "act_11516",
    "category": "Occupation",
    "activity": "plumbing activities",
    "mets": 3
  },
  {
    "id": "act_11520",
    "category": "Occupation",
    "activity": "printing, paper industry worker, standing",
    "mets": 2
  },
  {
    "id": "act_11525",
    "category": "Occupation",
    "activity": "police, directing traffic, standing",
    "mets": 2.5
  },
  {
    "id": "act_11526",
    "category": "Occupation",
    "activity": "police, driving a squad car, sitting",
    "mets": 2.5
  },
  {
    "id": "act_11527",
    "category": "Occupation",
    "activity": "police, riding in a squad car, sitting",
    "mets": 1.3
  },
  {
    "id": "act_11528",
    "category": "Occupation",
    "activity": "police, making an arrest, standing",
    "mets": 4
  },
  {
    "id": "act_11529",
    "category": "Occupation",
    "activity": "postal carrier, walking to deliver mail",
    "mets": 2.3
  },
  {
    "id": "act_11530",
    "category": "Occupation",
    "activity": "shoe repair, general",
    "mets": 2
  },
  {
    "id": "act_11540",
    "category": "Occupation",
    "activity": "shoveling, digging ditches",
    "mets": 7.8
  },
  {
    "id": "act_11550",
    "category": "Occupation",
    "activity": "shoveling, more than 16 lbs/minute, deep digging, vigorous effort",
    "mets": 8.8
  },
  {
    "id": "act_11560",
    "category": "Occupation",
    "activity": "shoveling, less than 10 lbs/minute, moderate effort",
    "mets": 5
  },
  {
    "id": "act_11570",
    "category": "Occupation",
    "activity": "shoveling, 10 to 15 lbs/minute, vigorous effort",
    "mets": 6.5
  },
  {
    "id": "act_11580",
    "category": "Occupation",
    "activity": "sitting tasks, light effort (e.g., office work, chemistry lab work, computer work, light assembly repair, watch repair, reading, desk work)",
    "mets": 1.5
  },
  {
    "id": "act_11585",
    "category": "Occupation",
    "activity": "sitting meetings, light effort, general, and/or with talking involved (e.g., eating at a business meeting)",
    "mets": 1.5
  },
  {
    "id": "act_11590",
    "category": "Occupation",
    "activity": "sitting tasks, moderate effort (e.g., pushing heavy levers, riding mower/forklift, crane operation)",
    "mets": 2.5
  },
  {
    "id": "act_11593",
    "category": "Occupation",
    "activity": "sitting, teaching stretching or yoga, or light effort exercise class",
    "mets": 2.8
  },
  {
    "id": "act_11600",
    "category": "Occupation",
    "activity": "standing tasks, light effort (e.g., bartending, store clerk, assembling, filing, duplicating, librarian, putting up a Christmas tree, standing and talking at work, changing clothes when teaching physical education, standing)",
    "mets": 3
  },
  {
    "id": "act_11610",
    "category": "Occupation",
    "activity": "standing, light/moderate effort (e.g., assemble/repair heavy parts, welding,stocking parts,auto repair,standing, packing boxes, nursing patient care)",
    "mets": 3
  },
  {
    "id": "act_11615",
    "category": "Occupation",
    "activity": "standing, moderate effort, lifting items continuously, 10 – 20 lbs, with limited walking or resting",
    "mets": 4.5
  },
  {
    "id": "act_11620",
    "category": "Occupation",
    "activity": "standing, moderate effort, intermittent lifting 50 lbs, hitch/twisting ropes",
    "mets": 3.5
  },
  {
    "id": "act_11630",
    "category": "Occupation",
    "activity": "standing, moderate/heavy tasks (e.g., lifting more than 50 lbs, masonry, painting, paper hanging)",
    "mets": 4.5
  },
  {
    "id": "act_11708",
    "category": "Occupation",
    "activity": "steel mill, moderate effort (e.g., fettling, forging, tipping molds)",
    "mets": 5.3
  },
  {
    "id": "act_11710",
    "category": "Occupation",
    "activity": "steel mill, vigorous effort (e.g., hand rolling, merchant mill rolling, removing slag, tending furnace)",
    "mets": 8.3
  },
  {
    "id": "act_11720",
    "category": "Occupation",
    "activity": "tailoring, cutting fabric",
    "mets": 2.3
  },
  {
    "id": "act_11730",
    "category": "Occupation",
    "activity": "tailoring, general",
    "mets": 2.5
  },
  {
    "id": "act_11740",
    "category": "Occupation",
    "activity": "tailoring, hand sewing",
    "mets": 1.8
  },
  {
    "id": "act_11750",
    "category": "Occupation",
    "activity": "tailoring, machine sewing",
    "mets": 2.5
  },
  {
    "id": "act_11760",
    "category": "Occupation",
    "activity": "tailoring, pressing",
    "mets": 3.5
  },
  {
    "id": "act_11763",
    "category": "Occupation",
    "activity": "tailoring, weaving, light effort (e.g., finishing operations, washing, dyeing, inspecting cloth, counting yards, paperwork)",
    "mets": 2
  },
  {
    "id": "act_11765",
    "category": "Occupation",
    "activity": "tailoring, weaving, moderate effort (e.g., spinning and weaving operations, delivering boxes of yam to spinners, loading of warp bean, pinwinding, conewinding, warping, cloth cutting)",
    "mets": 4
  },
  {
    "id": "act_11766",
    "category": "Occupation",
    "activity": "truck driving, loading and unloading truck, tying down load, standing, walking and carrying heavy loads",
    "mets": 6.5
  },
  {
    "id": "act_11767",
    "category": "Occupation",
    "activity": "Truch, driving delivery truck, taxi, shuttlebus, school bus",
    "mets": 2
  },
  {
    "id": "act_11770",
    "category": "Occupation",
    "activity": "typing, electric, manual or computer",
    "mets": 1.3
  },
  {
    "id": "act_11780",
    "category": "Occupation",
    "activity": "using heavy power tools such as pneumatic tools (e.g., jackhammers, drills)",
    "mets": 6.3
  },
  {
    "id": "act_11790",
    "category": "Occupation",
    "activity": "using heavy tools (not power) such as shovel, pick, tunnel bar, spade",
    "mets": 8
  },
  {
    "id": "act_11791",
    "category": "Occupation",
    "activity": "walking on job, less than 2.0 mph, very slow speed, in office or lab area",
    "mets": 2
  },
  {
    "id": "act_11792",
    "category": "Occupation",
    "activity": "walking on job, 3.0 mph, in office, moderate speed, not carrying anything",
    "mets": 3.5
  },
  {
    "id": "act_11793",
    "category": "Occupation",
    "activity": "walking on job, 3.5 mph, in office, brisk speed, not carrying anything",
    "mets": 4.3
  },
  {
    "id": "act_11795",
    "category": "Occupation",
    "activity": "walking on job, 2.5 mph, slow speed and carrying light objects less than 25 lbs",
    "mets": 3.5
  },
  {
    "id": "act_11796",
    "category": "Occupation",
    "activity": "walking, gathering things at work, ready to leave",
    "mets": 3
  },
  {
    "id": "act_11797",
    "category": "Occupation",
    "activity": "walking, 2.5 mph, slow speed, carrying heavy objects more than 25 lbs",
    "mets": 3.8
  },
  {
    "id": "act_11800",
    "category": "Occupation",
    "activity": "walking, 3.0 mph, moderately and carrying light objects less than 25 lbs",
    "mets": 4.5
  },
  {
    "id": "act_11805",
    "category": "Occupation",
    "activity": "walking, pushing a wheelchair",
    "mets": 3.5
  },
  {
    "id": "act_11810",
    "category": "Occupation",
    "activity": "walking, 3.5 mph, briskly and carrying objects less than 25 lbs",
    "mets": 4.8
  },
  {
    "id": "act_11820",
    "category": "Occupation",
    "activity": "walking or walk downstairs or standing, carrying objects about 25 to 49 lbs",
    "mets": 5
  },
  {
    "id": "act_11830",
    "category": "Occupation",
    "activity": "walking or walk downstairs or standing, carrying objects about 50 to 74 lbs",
    "mets": 6.5
  },
  {
    "id": "act_11840",
    "category": "Occupation",
    "activity": "walking or walk downstairs or standing, carrying objects about 75 to 99 lbs",
    "mets": 7.5
  },
  {
    "id": "act_11850",
    "category": "Occupation",
    "activity": "walking or walk downstairs or standing, carrying objects about 100 lbs or more",
    "mets": 8.5
  },
  {
    "id": "act_11870",
    "category": "Occupation",
    "activity": "working in scene shop, theater actor, backstage employee",
    "mets": 3
  },
  {
    "id": "act_12010",
    "category": "Running",
    "activity": "jog/walk combination (jogging component of less than 10 minutes) (Taylor Code 180)",
    "mets": 6
  },
  {
    "id": "act_12020",
    "category": "Running",
    "activity": "jogging, general",
    "mets": 7
  },
  {
    "id": "act_12025",
    "category": "Running",
    "activity": "jogging, in place",
    "mets": 8
  },
  {
    "id": "act_12027",
    "category": "Running",
    "activity": "jogging, on a mini-tramp",
    "mets": 4.5
  },
  {
    "id": "act_12029",
    "category": "Running",
    "activity": "Running, 4 mph (13 min/mile)",
    "mets": 6
  },
  {
    "id": "act_12030",
    "category": "Running",
    "activity": "running, 5 mph (12 min/mile)",
    "mets": 8.3
  },
  {
    "id": "act_12040",
    "category": "Running",
    "activity": "running, 5.2 mph (11.5 min/mile)",
    "mets": 9
  },
  {
    "id": "act_12050",
    "category": "Running",
    "activity": "running, 6 mph (10 min/mile)",
    "mets": 9.8
  },
  {
    "id": "act_12060",
    "category": "Running",
    "activity": "running, 6.7 mph (9 min/mile)",
    "mets": 10.5
  },
  {
    "id": "act_12070",
    "category": "Running",
    "activity": "running, 7 mph (8.5 min/mile)",
    "mets": 11
  },
  {
    "id": "act_12080",
    "category": "Running",
    "activity": "running, 7.5 mph (8 min/mile)",
    "mets": 11.5
  },
  {
    "id": "act_12090",
    "category": "Running",
    "activity": "running, 8 mph (7.5 min/mile)",
    "mets": 11.8
  },
  {
    "id": "act_12100",
    "category": "Running",
    "activity": "running, 8.6 mph (7 min/mile)",
    "mets": 12.3
  },
  {
    "id": "act_12110",
    "category": "Running",
    "activity": "running, 9 mph (6.5 min/mile)",
    "mets": 12.8
  },
  {
    "id": "act_12120",
    "category": "Running",
    "activity": "running, 10 mph (6 min/mile)",
    "mets": 14.5
  },
  {
    "id": "act_12130",
    "category": "Running",
    "activity": "running, 11 mph (5.5 min/mile)",
    "mets": 16
  },
  {
    "id": "act_12132",
    "category": "Running",
    "activity": "running, 12 mph (5 min/mile)",
    "mets": 19
  },
  {
    "id": "act_12134",
    "category": "Running",
    "activity": "running, 13 mph (4.6 min/mile)",
    "mets": 19.8
  },
  {
    "id": "act_12135",
    "category": "Running",
    "activity": "running, 14 mph (4.3 min/mile)",
    "mets": 23
  },
  {
    "id": "act_12140",
    "category": "Running",
    "activity": "running, cross country",
    "mets": 9
  },
  {
    "id": "act_12150",
    "category": "Running",
    "activity": "running, (Taylor code 200)",
    "mets": 8
  },
  {
    "id": "act_12170",
    "category": "Running",
    "activity": "running, stairs, up",
    "mets": 15
  },
  {
    "id": "act_12180",
    "category": "Running",
    "activity": "running, on a track, team practice",
    "mets": 10
  },
  {
    "id": "act_12190",
    "category": "Running",
    "activity": "running, training, pushing a wheelchair or baby carrier",
    "mets": 8
  },
  {
    "id": "act_12200",
    "category": "Running",
    "activity": "running, marathon",
    "mets": 13.3
  },
  {
    "id": "act_13000",
    "category": "Self Care",
    "activity": "getting ready for bed, general, standing",
    "mets": 2.3
  },
  {
    "id": "act_13009",
    "category": "Self Care",
    "activity": "sitting on toilet, eliminating while standing or squating",
    "mets": 1.8
  },
  {
    "id": "act_13010",
    "category": "Self Care",
    "activity": "bathing, sitting",
    "mets": 1.5
  },
  {
    "id": "act_13020",
    "category": "Self Care",
    "activity": "dressing, undressing, standing or sitting",
    "mets": 2.5
  },
  {
    "id": "act_13030",
    "category": "Self Care",
    "activity": "eating, sitting",
    "mets": 1.5
  },
  {
    "id": "act_13035",
    "category": "Self Care",
    "activity": "talking and eating or eating only, standing",
    "mets": 2
  },
  {
    "id": "act_13036",
    "category": "Self Care",
    "activity": "taking medication, sitting or standing",
    "mets": 1.5
  },
  {
    "id": "act_13040",
    "category": "Self Care",
    "activity": "grooming, washing hands, shaving, brushing teeth, putting on make-up, sitting or standing",
    "mets": 2
  },
  {
    "id": "act_13045",
    "category": "Self Care",
    "activity": "hairstyling, standing",
    "mets": 2.5
  },
  {
    "id": "act_13046",
    "category": "Self Care",
    "activity": "having hair or nails done by someone else, sitting",
    "mets": 1.3
  },
  {
    "id": "act_13050",
    "category": "Self Care",
    "activity": "showering, toweling off, standing",
    "mets": 2
  },
  {
    "id": "act_14010",
    "category": "Sexual Activity",
    "activity": "active, vigorous effort",
    "mets": 2.8
  },
  {
    "id": "act_14020",
    "category": "Sexual Activity",
    "activity": "general, moderate effort",
    "mets": 1.8
  },
  {
    "id": "act_14030",
    "category": "Sexual Activity",
    "activity": "passive, light effort, kissing, hugging",
    "mets": 1.3
  },
  {
    "id": "act_15000",
    "category": "Sports",
    "activity": "Alaska Native Games, Eskimo Olympics, general",
    "mets": 5.5
  },
  {
    "id": "act_15010",
    "category": "Sports",
    "activity": "archery, non-hunting",
    "mets": 4.3
  },
  {
    "id": "act_15020",
    "category": "Sports",
    "activity": "badminton, competitive (Taylor Code 450)",
    "mets": 7
  },
  {
    "id": "act_15030",
    "category": "Sports",
    "activity": "badminton, social singles and doubles, general",
    "mets": 5.5
  },
  {
    "id": "act_15040",
    "category": "Sports",
    "activity": "basketball, game (Taylor Code 490)",
    "mets": 8
  },
  {
    "id": "act_15050",
    "category": "Sports",
    "activity": "basketball, non-game, general (Taylor Code 480)",
    "mets": 6
  },
  {
    "id": "act_15055",
    "category": "Sports",
    "activity": "basketball, general",
    "mets": 6.5
  },
  {
    "id": "act_15060",
    "category": "Sports",
    "activity": "basketball, officiating (Taylor Code 500)",
    "mets": 7
  },
  {
    "id": "act_15070",
    "category": "Sports",
    "activity": "basketball, shooting baskets",
    "mets": 4.5
  },
  {
    "id": "act_15072",
    "category": "Sports",
    "activity": "basketball, drills, practice",
    "mets": 9.3
  },
  {
    "id": "act_15075",
    "category": "Sports",
    "activity": "basketball, wheelchair",
    "mets": 7.8
  },
  {
    "id": "act_15080",
    "category": "Sports",
    "activity": "billiards",
    "mets": 2.5
  },
  {
    "id": "act_15090",
    "category": "Sports",
    "activity": "bowling (Taylor Code 390)",
    "mets": 3
  },
  {
    "id": "act_15092",
    "category": "Sports",
    "activity": "bowling, indoor, bowling alley",
    "mets": 3.8
  },
  {
    "id": "act_15100",
    "category": "Sports",
    "activity": "boxing, in ring, general",
    "mets": 12.8
  },
  {
    "id": "act_15110",
    "category": "Sports",
    "activity": "boxing, punching bag",
    "mets": 5.5
  },
  {
    "id": "act_15120",
    "category": "Sports",
    "activity": "boxing, sparring",
    "mets": 7.8
  },
  {
    "id": "act_15130",
    "category": "Sports",
    "activity": "broomball",
    "mets": 7
  },
  {
    "id": "act_15135",
    "category": "Sports",
    "activity": "children’s games, adults playing (e.g., hopscotch, 4-square, dodgeball, playground apparatus, t-ball, tetherball, marbles, arcade games), moderate effort",
    "mets": 5.8
  },
  {
    "id": "act_15138",
    "category": "Sports",
    "activity": "cheerleading, gymnastic moves, competitive",
    "mets": 6
  },
  {
    "id": "act_15140",
    "category": "Sports",
    "activity": "coaching, football, soccer, basketball, baseball, swimming, etc.",
    "mets": 4
  },
  {
    "id": "act_15142",
    "category": "Sports",
    "activity": "coaching, actively playing sport with players",
    "mets": 8
  },
  {
    "id": "act_15150",
    "category": "Sports",
    "activity": "cricket, batting, bowling, fielding",
    "mets": 4.8
  },
  {
    "id": "act_15160",
    "category": "Sports",
    "activity": "croquet",
    "mets": 3.3
  },
  {
    "id": "act_15170",
    "category": "Sports",
    "activity": "curling",
    "mets": 4
  },
  {
    "id": "act_15180",
    "category": "Sports",
    "activity": "darts, wall or lawn",
    "mets": 2.5
  },
  {
    "id": "act_15190",
    "category": "Sports",
    "activity": "drag racing, pushing or driving a car",
    "mets": 6
  },
  {
    "id": "act_15192",
    "category": "Sports",
    "activity": "auto racing, open wheel",
    "mets": 8.5
  },
  {
    "id": "act_15200",
    "category": "Sports",
    "activity": "fencing",
    "mets": 6
  },
  {
    "id": "act_15210",
    "category": "Sports",
    "activity": "football, competitive",
    "mets": 8
  },
  {
    "id": "act_15230",
    "category": "Sports",
    "activity": "football, touch, flag, general (Taylor Code 510)",
    "mets": 8
  },
  {
    "id": "act_15232",
    "category": "Sports",
    "activity": "football, touch, flag, light effort",
    "mets": 4
  },
  {
    "id": "act_15235",
    "category": "Sports",
    "activity": "football or baseball, playing catch",
    "mets": 2.5
  },
  {
    "id": "act_15240",
    "category": "Sports",
    "activity": "frisbee playing, general",
    "mets": 3
  },
  {
    "id": "act_15250",
    "category": "Sports",
    "activity": "frisbee, ultimate",
    "mets": 8
  },
  {
    "id": "act_15255",
    "category": "Sports",
    "activity": "golf, general",
    "mets": 4.8
  },
  {
    "id": "act_15265",
    "category": "Sports",
    "activity": "golf, walking, carrying clubs",
    "mets": 4.3
  },
  {
    "id": "act_15270",
    "category": "Sports",
    "activity": "golf, miniature, driving range",
    "mets": 3
  },
  {
    "id": "act_15285",
    "category": "Sports",
    "activity": "golf, walking, pulling clubs",
    "mets": 5.3
  },
  {
    "id": "act_15290",
    "category": "Sports",
    "activity": "golf, using power cart (Taylor Code 070)",
    "mets": 3.5
  },
  {
    "id": "act_15300",
    "category": "Sports",
    "activity": "gymnastics, general",
    "mets": 3.8
  },
  {
    "id": "act_15310",
    "category": "Sports",
    "activity": "hacky sack",
    "mets": 4
  },
  {
    "id": "act_15320",
    "category": "Sports",
    "activity": "handball, general (Taylor Code 520)",
    "mets": 12
  },
  {
    "id": "act_15330",
    "category": "Sports",
    "activity": "handball, team",
    "mets": 8
  },
  {
    "id": "act_15335",
    "category": "Sports",
    "activity": "high ropes course, multiple elements",
    "mets": 4
  },
  {
    "id": "act_15340",
    "category": "Sports",
    "activity": "hang gliding",
    "mets": 3.5
  },
  {
    "id": "act_15350",
    "category": "Sports",
    "activity": "hockey, field",
    "mets": 7.8
  },
  {
    "id": "act_15360",
    "category": "Sports",
    "activity": "hockey, ice, general",
    "mets": 8
  },
  {
    "id": "act_15362",
    "category": "Sports",
    "activity": "hockey, ice, competitive",
    "mets": 10
  },
  {
    "id": "act_15370",
    "category": "Sports",
    "activity": "horseback riding, general",
    "mets": 5.5
  },
  {
    "id": "act_15375",
    "category": "Sports",
    "activity": "horse chores, feeding, watering, cleaning stalls, implied walking and lifting loads",
    "mets": 4.3
  },
  {
    "id": "act_15380",
    "category": "Sports",
    "activity": "saddling, cleaning, grooming, harnessing and unharnessing horse",
    "mets": 4.5
  },
  {
    "id": "act_15390",
    "category": "Sports",
    "activity": "horseback riding, trotting",
    "mets": 5.8
  },
  {
    "id": "act_15395",
    "category": "Sports",
    "activity": "horseback riding, canter or gallop",
    "mets": 7.3
  },
  {
    "id": "act_15400",
    "category": "Sports",
    "activity": "horseback riding,walking",
    "mets": 3.8
  },
  {
    "id": "act_15402",
    "category": "Sports",
    "activity": "horseback riding, jumping",
    "mets": 9
  },
  {
    "id": "act_15408",
    "category": "Sports",
    "activity": "horse cart, driving, standing or sitting",
    "mets": 1.8
  },
  {
    "id": "act_15410",
    "category": "Sports",
    "activity": "horseshoe pitching, quoits",
    "mets": 3
  },
  {
    "id": "act_15420",
    "category": "Sports",
    "activity": "jai alai",
    "mets": 12
  },
  {
    "id": "act_15425",
    "category": "Sports",
    "activity": "martial arts, different types, slower pace, novice performers, practice",
    "mets": 5.3
  },
  {
    "id": "act_15430",
    "category": "Sports",
    "activity": "martial arts, different types, moderate pace (e.g., judo, jujitsu, karate, kick boxing, tae kwan do, tai-bo, Muay Thai boxing)",
    "mets": 10.3
  },
  {
    "id": "act_15440",
    "category": "Sports",
    "activity": "juggling",
    "mets": 4
  },
  {
    "id": "act_15450",
    "category": "Sports",
    "activity": "kickball",
    "mets": 7
  },
  {
    "id": "act_15460",
    "category": "Sports",
    "activity": "lacrosse",
    "mets": 8
  },
  {
    "id": "act_15465",
    "category": "Sports",
    "activity": "lawn bowling, bocce ball, outdoor",
    "mets": 3.3
  },
  {
    "id": "act_15470",
    "category": "Sports",
    "activity": "moto-cross, off-road motor sports, all-terrain vehicle, general",
    "mets": 4
  },
  {
    "id": "act_15480",
    "category": "Sports",
    "activity": "orienteering",
    "mets": 9
  },
  {
    "id": "act_15490",
    "category": "Sports",
    "activity": "paddleball, competitive",
    "mets": 10
  },
  {
    "id": "act_15500",
    "category": "Sports",
    "activity": "paddleball, casual, general (Taylor Code 460)",
    "mets": 6
  },
  {
    "id": "act_15510",
    "category": "Sports",
    "activity": "polo, on horseback",
    "mets": 8
  },
  {
    "id": "act_15520",
    "category": "Sports",
    "activity": "racquetball, competitive",
    "mets": 10
  },
  {
    "id": "act_15530",
    "category": "Sports",
    "activity": "racquetball, general (Taylor Code 470)",
    "mets": 7
  },
  {
    "id": "act_15533",
    "category": "Sports",
    "activity": "rock or mountain climbing (Taylor Code 470) (Formerly code = 17120)",
    "mets": 8
  },
  {
    "id": "act_15535",
    "category": "Sports",
    "activity": "rock climbing, ascending rock, high difficulty",
    "mets": 7.5
  },
  {
    "id": "act_15537",
    "category": "Sports",
    "activity": "rock climbing, ascending or traversing rock, low-to-moderate difficulty",
    "mets": 5.8
  },
  {
    "id": "act_15540",
    "category": "Sports",
    "activity": "rock climbing, rappelling",
    "mets": 5
  },
  {
    "id": "act_15542",
    "category": "Sports",
    "activity": "rodeo sports, general, light effort",
    "mets": 4
  },
  {
    "id": "act_15544",
    "category": "Sports",
    "activity": "rodeo sports, general, moderate effort",
    "mets": 5.5
  },
  {
    "id": "act_15546",
    "category": "Sports",
    "activity": "rodeo sports, general, vigorous effort",
    "mets": 7
  },
  {
    "id": "act_15550",
    "category": "Sports",
    "activity": "rope jumping, fast pace, 120-160 skips/min",
    "mets": 12.3
  },
  {
    "id": "act_15551",
    "category": "Sports",
    "activity": "rope jumping, moderate pace, 100-120 skips/min, general, 2 foot skip, plain bounce",
    "mets": 11.8
  },
  {
    "id": "act_15552",
    "category": "Sports",
    "activity": "rope jumping, slow pace, < 100 skips/min, 2 foot skip, rhythm bounce",
    "mets": 8.8
  },
  {
    "id": "act_15560",
    "category": "Sports",
    "activity": "rugby, union, team, competitive",
    "mets": 8.3
  },
  {
    "id": "act_15562",
    "category": "Sports",
    "activity": "rugby, touch, non-competitive",
    "mets": 6.3
  },
  {
    "id": "act_15570",
    "category": "Sports",
    "activity": "shuffleboard",
    "mets": 3
  },
  {
    "id": "act_15580",
    "category": "Sports",
    "activity": "skateboarding, general, moderate effort",
    "mets": 5
  },
  {
    "id": "act_15582",
    "category": "Sports",
    "activity": "skateboarding, competitive, vigorous effort",
    "mets": 6
  },
  {
    "id": "act_15590",
    "category": "Sports",
    "activity": "skating, roller (Taylor Code 360)",
    "mets": 7
  },
  {
    "id": "act_15591",
    "category": "Sports",
    "activity": "rollerblading, in-line skating, 14.4 km/h (9.0 mph), recreational pace",
    "mets": 7.5
  },
  {
    "id": "act_15592",
    "category": "Sports",
    "activity": "rollerblading, in-line skating, 17.7 km/h (11.0 mph), moderate pace, exercise training",
    "mets": 9.8
  },
  {
    "id": "act_15593",
    "category": "Sports",
    "activity": "rollerblading, in-line skating, 21.0 to 21.7 km/h (13.0 to 13.6 mph), fast pace, exercise training",
    "mets": 12.3
  },
  {
    "id": "act_15594",
    "category": "Sports",
    "activity": "rollerblading, in-line skating, 24.0 km/h (15.0 mph), maximal effort",
    "mets": 14
  },
  {
    "id": "act_15600",
    "category": "Sports",
    "activity": "skydiving, base jumping, bungee jumping",
    "mets": 3.5
  },
  {
    "id": "act_15605",
    "category": "Sports",
    "activity": "soccer, competitive",
    "mets": 10
  },
  {
    "id": "act_15610",
    "category": "Sports",
    "activity": "soccer, casual, general (Taylor Code 540)",
    "mets": 7
  },
  {
    "id": "act_15620",
    "category": "Sports",
    "activity": "softball or baseball, fast or slow pitch, general (Taylor Code 440)",
    "mets": 5
  },
  {
    "id": "act_15625",
    "category": "Sports",
    "activity": "softball, practice",
    "mets": 4
  },
  {
    "id": "act_15630",
    "category": "Sports",
    "activity": "softball, officiating",
    "mets": 4
  },
  {
    "id": "act_15640",
    "category": "Sports",
    "activity": "softball,pitching",
    "mets": 6
  },
  {
    "id": "act_15645",
    "category": "Sports",
    "activity": "sports spectator, very excited, emotional, physically moving",
    "mets": 3.3
  },
  {
    "id": "act_15650",
    "category": "Sports",
    "activity": "squash (Taylor Code 530)",
    "mets": 12
  },
  {
    "id": "act_15652",
    "category": "Sports",
    "activity": "squash, general",
    "mets": 7.3
  },
  {
    "id": "act_15660",
    "category": "Sports",
    "activity": "table tennis, ping pong (Taylor Code 410)",
    "mets": 4
  },
  {
    "id": "act_15670",
    "category": "Sports",
    "activity": "tai chi, qi gong, general",
    "mets": 3
  },
  {
    "id": "act_15672",
    "category": "Sports",
    "activity": "tai chi, qi gong, sitting, light effort",
    "mets": 1.5
  },
  {
    "id": "act_15675",
    "category": "Sports",
    "activity": "tennis, general",
    "mets": 7.3
  },
  {
    "id": "act_15680",
    "category": "Sports",
    "activity": "tennis, doubles (Taylor Code 430)",
    "mets": 6
  },
  {
    "id": "act_15685",
    "category": "Sports",
    "activity": "tennis, doubles",
    "mets": 4.5
  },
  {
    "id": "act_15690",
    "category": "Sports",
    "activity": "tennis, singles (Taylor Code 420)",
    "mets": 8
  },
  {
    "id": "act_15695",
    "category": "Sports",
    "activity": "tennis, hitting balls, non-game play, moderate effort",
    "mets": 5
  },
  {
    "id": "act_15700",
    "category": "Sports",
    "activity": "trampoline, recreational",
    "mets": 3.5
  },
  {
    "id": "act_15702",
    "category": "Sports",
    "activity": "trampoline, competitive",
    "mets": 4.5
  },
  {
    "id": "act_15710",
    "category": "Sports",
    "activity": "volleyball (Taylor Code 400)",
    "mets": 4
  },
  {
    "id": "act_15711",
    "category": "Sports",
    "activity": "volleyball, competitive, in gymnasium",
    "mets": 6
  },
  {
    "id": "act_15720",
    "category": "Sports",
    "activity": "volleyball, non-competitive, 6 - 9 member team, general",
    "mets": 3
  },
  {
    "id": "act_15725",
    "category": "Sports",
    "activity": "volleyball, beach, in sand",
    "mets": 8
  },
  {
    "id": "act_15730",
    "category": "Sports",
    "activity": "wrestling (one match = 5 minutes)",
    "mets": 6
  },
  {
    "id": "act_15731",
    "category": "Sports",
    "activity": "wallyball, general",
    "mets": 7
  },
  {
    "id": "act_15732",
    "category": "Sports",
    "activity": "track and field (e.g., shot, discus, hammer throw)",
    "mets": 4
  },
  {
    "id": "act_15733",
    "category": "Sports",
    "activity": "track and field (e.g., high jump, long jump, triple jump, javelin, pole vault)",
    "mets": 6
  },
  {
    "id": "act_15734",
    "category": "Sports",
    "activity": "track and field (e.g., steeplechase, hurdles)",
    "mets": 10
  },
  {
    "id": "act_16010",
    "category": "Transportation",
    "activity": "automobile or light truck (not a semi) driving",
    "mets": 2.5
  },
  {
    "id": "act_16015",
    "category": "Transportation",
    "activity": "riding in a car or truck",
    "mets": 1.3
  },
  {
    "id": "act_16016",
    "category": "Transportation",
    "activity": "riding in a bus or train",
    "mets": 1.3
  },
  {
    "id": "act_16020",
    "category": "Transportation",
    "activity": "flying airplane or helicopter",
    "mets": 1.8
  },
  {
    "id": "act_16030",
    "category": "Transportation",
    "activity": "motor scooter, motorcycle",
    "mets": 3.5
  },
  {
    "id": "act_16035",
    "category": "Transportation",
    "activity": "pulling rickshaw",
    "mets": 6.3
  },
  {
    "id": "act_16040",
    "category": "Transportation",
    "activity": "pushing plane in and out of hangar",
    "mets": 6
  },
  {
    "id": "act_16050",
    "category": "Transportation",
    "activity": "truck, semi, tractor, > 1 ton, or bus, driving",
    "mets": 2.5
  },
  {
    "id": "act_16060",
    "category": "Transportation",
    "activity": "walking for transportation, 2.8-3.2 mph, level, moderate pace, firm surface",
    "mets": 3.5
  },
  {
    "id": "act_17010",
    "category": "Walking",
    "activity": "backpacking (Taylor Code 050)",
    "mets": 7
  },
  {
    "id": "act_17012",
    "category": "Walking",
    "activity": "backpacking, hiking or organized walking with a daypack",
    "mets": 7.8
  },
  {
    "id": "act_17020",
    "category": "Walking",
    "activity": "carrying 15 pound load (e.g. suitcase), level ground or downstairs",
    "mets": 5
  },
  {
    "id": "act_17021",
    "category": "Walking",
    "activity": "carrying 15 lb child, slow walking",
    "mets": 2.3
  },
  {
    "id": "act_17025",
    "category": "Walking",
    "activity": "carrying load upstairs, general",
    "mets": 8.3
  },
  {
    "id": "act_17026",
    "category": "Walking",
    "activity": "carrying 1 to 15 lb load, upstairs",
    "mets": 5
  },
  {
    "id": "act_17027",
    "category": "Walking",
    "activity": "carrying 16 to 24 lb load, upstairs",
    "mets": 6
  },
  {
    "id": "act_17028",
    "category": "Walking",
    "activity": "carrying 25 to 49 lb load, upstairs",
    "mets": 8
  },
  {
    "id": "act_17029",
    "category": "Walking",
    "activity": "carrying 50 to 74 lb load, upstairs",
    "mets": 10
  },
  {
    "id": "act_17030",
    "category": "Walking",
    "activity": "carrying > 74 lb load, upstairs",
    "mets": 12
  },
  {
    "id": "act_17031",
    "category": "Walking",
    "activity": "loading /unloading a car, implied walking",
    "mets": 3.5
  },
  {
    "id": "act_17033",
    "category": "Walking",
    "activity": "climbing hills, no load",
    "mets": 6.3
  },
  {
    "id": "act_17035",
    "category": "Walking",
    "activity": "climbing hills with 0 to 9 lb load",
    "mets": 6.5
  },
  {
    "id": "act_17040",
    "category": "Walking",
    "activity": "climbing hills with 10 to 20 lb load",
    "mets": 7.3
  },
  {
    "id": "act_17050",
    "category": "Walking",
    "activity": "climbing hills with 21 to 42 lb load",
    "mets": 8.3
  },
  {
    "id": "act_17060",
    "category": "Walking",
    "activity": "climbing hills with 42+ lb load",
    "mets": 9
  },
  {
    "id": "act_17070",
    "category": "Walking",
    "activity": "descending stairs",
    "mets": 3.5
  },
  {
    "id": "act_17080",
    "category": "Walking",
    "activity": "hiking, cross country (Taylor Code 040)",
    "mets": 6
  },
  {
    "id": "act_17082",
    "category": "Walking",
    "activity": "hiking or walking at a normal pace through fields and hillsides",
    "mets": 5.3
  },
  {
    "id": "act_17085",
    "category": "Walking",
    "activity": "bird watching, slow walk",
    "mets": 2.5
  },
  {
    "id": "act_17088",
    "category": "Walking",
    "activity": "marching, moderate speed, military, no pack",
    "mets": 4.5
  },
  {
    "id": "act_17090",
    "category": "Walking",
    "activity": "marching rapidly, military, no pack",
    "mets": 8
  },
  {
    "id": "act_17100",
    "category": "Walking",
    "activity": "pushing or pulling stroller with child or walking with children, 2.5 to 3.1 mph",
    "mets": 4
  },
  {
    "id": "act_17105",
    "category": "Walking",
    "activity": "pushing a wheelchair, non-occupational",
    "mets": 3.8
  },
  {
    "id": "act_17110",
    "category": "Walking",
    "activity": "race walking",
    "mets": 6.5
  },
  {
    "id": "act_17130",
    "category": "Walking",
    "activity": "stair climbing, using or climbing up ladder (Taylor Code 030)",
    "mets": 8
  },
  {
    "id": "act_17133",
    "category": "Walking",
    "activity": "stair climbing, slow pace",
    "mets": 4
  },
  {
    "id": "act_17134",
    "category": "Walking",
    "activity": "stair climbing, fast pace",
    "mets": 8.8
  },
  {
    "id": "act_17140",
    "category": "Walking",
    "activity": "using crutches",
    "mets": 5
  },
  {
    "id": "act_17150",
    "category": "Walking",
    "activity": "walking, household",
    "mets": 2
  },
  {
    "id": "act_17151",
    "category": "Walking",
    "activity": "walking, less than 2.0 mph, level, strolling, very slow",
    "mets": 2
  },
  {
    "id": "act_17152",
    "category": "Walking",
    "activity": "walking, 2.0 mph, level, slow pace, firm surface",
    "mets": 2.8
  },
  {
    "id": "act_17160",
    "category": "Walking",
    "activity": "walking for pleasure (Taylor Code 010)",
    "mets": 3.5
  },
  {
    "id": "act_17161",
    "category": "Walking",
    "activity": "walking from house to car or bus, from car or bus to go places, from car or bus to and from the worksite",
    "mets": 2.5
  },
  {
    "id": "act_17162",
    "category": "Walking",
    "activity": "walking to neighbor’s house or family’s house for social reasons",
    "mets": 2.5
  },
  {
    "id": "act_17165",
    "category": "Walking",
    "activity": "walking the dog",
    "mets": 3
  },
  {
    "id": "act_17170",
    "category": "Walking",
    "activity": "walking, 2.5 mph, level, firm surface",
    "mets": 3
  },
  {
    "id": "act_17180",
    "category": "Walking",
    "activity": "walking, 2.5 mph, downhill",
    "mets": 3.3
  },
  {
    "id": "act_17190",
    "category": "Walking",
    "activity": "walking, 2.8 to 3.2 mph, level, moderate pace, firm surface",
    "mets": 3.5
  },
  {
    "id": "act_17200",
    "category": "Walking",
    "activity": "walking, 3.5 mph, level, brisk, firm surface, walking for exercise",
    "mets": 4.3
  },
  {
    "id": "act_17210",
    "category": "Walking",
    "activity": "walking, 2.9 to 3.5 mph, uphill, 1 to 5% grade",
    "mets": 5.3
  },
  {
    "id": "act_17211",
    "category": "Walking",
    "activity": "walking, 2.9 to 3.5 mph, uphill, 6% to 15% grade",
    "mets": 8
  },
  {
    "id": "act_17220",
    "category": "Walking",
    "activity": "walking, 4.0 mph, level, firm surface, very brisk pace",
    "mets": 5
  },
  {
    "id": "act_17230",
    "category": "Walking",
    "activity": "walking, 4.5 mph, level, firm surface, very, very brisk",
    "mets": 7
  },
  {
    "id": "act_17231",
    "category": "Walking",
    "activity": "walking, 5.0 mph, level, firm surface",
    "mets": 8.3
  },
  {
    "id": "act_17235",
    "category": "Walking",
    "activity": "walking, 5.0 mph, uphill, 3% grade",
    "mets": 9.8
  },
  {
    "id": "act_17250",
    "category": "Walking",
    "activity": "walking, for pleasure, work break",
    "mets": 3.5
  },
  {
    "id": "act_17260",
    "category": "Walking",
    "activity": "walking, grass track",
    "mets": 4.8
  },
  {
    "id": "act_17262",
    "category": "Walking",
    "activity": "walking, normal pace, plowed field or sand",
    "mets": 4.5
  },
  {
    "id": "act_17270",
    "category": "Walking",
    "activity": "walking, to work or class (Taylor Code 015)",
    "mets": 4
  },
  {
    "id": "act_17280",
    "category": "Walking",
    "activity": "walking, to and from an outhouse",
    "mets": 2.5
  },
  {
    "id": "act_17302",
    "category": "Walking",
    "activity": "walking, for exercise, 3.5 to 4 mph, with ski poles, Nordic walking, level, moderate pace",
    "mets": 4.8
  },
  {
    "id": "act_17305",
    "category": "Walking",
    "activity": "walking, for exercise, 5.0 mph, with ski poles, Nordic walking, level, fast pace",
    "mets": 9.5
  },
  {
    "id": "act_17310",
    "category": "Walking",
    "activity": "walking, for exercise, with ski poles, Nordic walking, uphill",
    "mets": 6.8
  },
  {
    "id": "act_17320",
    "category": "Walking",
    "activity": "walking, backwards, 3.5 mph, level",
    "mets": 6
  },
  {
    "id": "act_17325",
    "category": "Walking",
    "activity": "walking, backwards, 3.5 mph, uphill, 5% grade",
    "mets": 8
  },
  {
    "id": "act_18010",
    "category": "Water Activities",
    "activity": "boating, power, driving",
    "mets": 2.5
  },
  {
    "id": "act_18012",
    "category": "Water Activities",
    "activity": "boating, power, passenger, light",
    "mets": 1.3
  },
  {
    "id": "act_18020",
    "category": "Water Activities",
    "activity": "canoeing, on camping trip (Taylor Code 270)",
    "mets": 4
  },
  {
    "id": "act_18025",
    "category": "Water Activities",
    "activity": "canoeing, harvesting wild rice, knocking rice off the stalks",
    "mets": 3.3
  },
  {
    "id": "act_18030",
    "category": "Water Activities",
    "activity": "canoeing, portaging",
    "mets": 7
  },
  {
    "id": "act_18040",
    "category": "Water Activities",
    "activity": "canoeing, rowing, 2.0-3.9 mph, light effort",
    "mets": 2.8
  },
  {
    "id": "act_18050",
    "category": "Water Activities",
    "activity": "canoeing, rowing, 4.0-5.9 mph, moderate effort",
    "mets": 5.8
  },
  {
    "id": "act_18060",
    "category": "Water Activities",
    "activity": "canoeing, rowing, kayaking, competition, >6 mph, vigorous effort",
    "mets": 12.5
  },
  {
    "id": "act_18070",
    "category": "Water Activities",
    "activity": "canoeing, rowing, for pleasure, general (Taylor Code 250)",
    "mets": 3.5
  },
  {
    "id": "act_18080",
    "category": "Water Activities",
    "activity": "canoeing, rowing, in competition, or crew or sculling (Taylor Code 260)",
    "mets": 12
  },
  {
    "id": "act_18090",
    "category": "Water Activities",
    "activity": "diving, springboard or platform",
    "mets": 3
  },
  {
    "id": "act_18100",
    "category": "Water Activities",
    "activity": "kayaking, moderate effort",
    "mets": 5
  },
  {
    "id": "act_18110",
    "category": "Water Activities",
    "activity": "paddle boat",
    "mets": 4
  },
  {
    "id": "act_18120",
    "category": "Water Activities",
    "activity": "sailing, boat and board sailing, windsurfing, ice sailing, general (Taylor Code 235)",
    "mets": 3
  },
  {
    "id": "act_18130",
    "category": "Water Activities",
    "activity": "sailing, in competition",
    "mets": 4.5
  },
  {
    "id": "act_18140",
    "category": "Water Activities",
    "activity": "sailing, Sunfish/Laser/Hobby Cat, Keel boats, ocean sailing, yachting, leisure",
    "mets": 3.3
  },
  {
    "id": "act_18150",
    "category": "Water Activities",
    "activity": "skiing, water or wakeboarding (Taylor Code 220)",
    "mets": 6
  },
  {
    "id": "act_18160",
    "category": "Water Activities",
    "activity": "jet skiing, driving, in water",
    "mets": 7
  },
  {
    "id": "act_18180",
    "category": "Water Activities",
    "activity": "skindiving, fast",
    "mets": 15.8
  },
  {
    "id": "act_18190",
    "category": "Water Activities",
    "activity": "skindiving, moderate",
    "mets": 11.8
  },
  {
    "id": "act_18200",
    "category": "Water Activities",
    "activity": "skindiving, scuba diving, general (Taylor Code 310)",
    "mets": 7
  },
  {
    "id": "act_18210",
    "category": "Water Activities",
    "activity": "snorkeling (Taylor Code 310)",
    "mets": 5
  },
  {
    "id": "act_18220",
    "category": "Water Activities",
    "activity": "surfing, body or board, general",
    "mets": 3
  },
  {
    "id": "act_18222",
    "category": "Water Activities",
    "activity": "surfing, body or board, competitive",
    "mets": 5
  },
  {
    "id": "act_18225",
    "category": "Water Activities",
    "activity": "paddle boarding, standing",
    "mets": 6
  },
  {
    "id": "act_18230",
    "category": "Water Activities",
    "activity": "swimming laps, freestyle, fast, vigorous effort",
    "mets": 9.8
  },
  {
    "id": "act_18240",
    "category": "Water Activities",
    "activity": "swimming laps, freestyle, front crawl, slow, light or moderate effort",
    "mets": 5.8
  },
  {
    "id": "act_18250",
    "category": "Water Activities",
    "activity": "swimming, backstroke, general, training or competition",
    "mets": 9.5
  },
  {
    "id": "act_18255",
    "category": "Water Activities",
    "activity": "swimming, backstroke, recreational",
    "mets": 4.8
  },
  {
    "id": "act_18260",
    "category": "Water Activities",
    "activity": "swimming, breaststroke, general, training or competition",
    "mets": 10.3
  },
  {
    "id": "act_18265",
    "category": "Water Activities",
    "activity": "swimming, breaststroke, recreational",
    "mets": 5.3
  },
  {
    "id": "act_18270",
    "category": "Water Activities",
    "activity": "swimming, butterfly, general",
    "mets": 13.8
  },
  {
    "id": "act_18280",
    "category": "Water Activities",
    "activity": "swimming, crawl, fast speed, ~75 yards/minute, vigorous effort",
    "mets": 10
  },
  {
    "id": "act_18290",
    "category": "Water Activities",
    "activity": "swimming, crawl, medium speed, ~50 yards/minute, vigorous effort",
    "mets": 8.3
  },
  {
    "id": "act_18300",
    "category": "Water Activities",
    "activity": "swimming, lake, ocean, river (Taylor Codes 280, 295)",
    "mets": 6
  },
  {
    "id": "act_18310",
    "category": "Water Activities",
    "activity": "swimming, leisurely, not lap swimming, general",
    "mets": 6
  },
  {
    "id": "act_18320",
    "category": "Water Activities",
    "activity": "swimming, sidestroke, general",
    "mets": 7
  },
  {
    "id": "act_18330",
    "category": "Water Activities",
    "activity": "swimming, synchronized",
    "mets": 8
  },
  {
    "id": "act_18340",
    "category": "Water Activities",
    "activity": "swimming, treading water, fast, vigorous effort",
    "mets": 9.8
  },
  {
    "id": "act_18350",
    "category": "Water Activities",
    "activity": "swimming, treading water, moderate effort, general",
    "mets": 3.5
  },
  {
    "id": "act_18352",
    "category": "Water Activities",
    "activity": "tubing, floating on a river, general",
    "mets": 2.3
  },
  {
    "id": "act_18355",
    "category": "Water Activities",
    "activity": "water aerobics, water calisthenics",
    "mets": 5.5
  },
  {
    "id": "act_18360",
    "category": "Water Activities",
    "activity": "water polo",
    "mets": 10
  },
  {
    "id": "act_18365",
    "category": "Water Activities",
    "activity": "water volleyball",
    "mets": 3
  },
  {
    "id": "act_18366",
    "category": "Water Activities",
    "activity": "water jogging",
    "mets": 9.8
  },
  {
    "id": "act_18367",
    "category": "Water Activities",
    "activity": "water walking, light effort, slow pace",
    "mets": 2.5
  },
  {
    "id": "act_18368",
    "category": "Water Activities",
    "activity": "water walking, moderate effort, moderate pace",
    "mets": 4.5
  },
  {
    "id": "act_18369",
    "category": "Water Activities",
    "activity": "water walking, vigorous effort, brisk pace",
    "mets": 6.8
  },
  {
    "id": "act_18370",
    "category": "Water Activities",
    "activity": "whitewater rafting, kayaking, or canoeing",
    "mets": 5
  },
  {
    "id": "act_18380",
    "category": "Water Activities",
    "activity": "windsurfing, not pumping for speed",
    "mets": 5
  },
  {
    "id": "act_18385",
    "category": "Water Activities",
    "activity": "windsurfing or kitesurfing, crossing trial",
    "mets": 11
  },
  {
    "id": "act_18390",
    "category": "Water Activities",
    "activity": "windsurfing, competition, pumping for speed",
    "mets": 13.5
  },
  {
    "id": "act_19005",
    "category": "Winter Activities",
    "activity": "dog sledding, mushing",
    "mets": 7.5
  },
  {
    "id": "act_19006",
    "category": "Winter Activities",
    "activity": "dog sledding, passenger",
    "mets": 2.5
  },
  {
    "id": "act_19010",
    "category": "Winter Activities",
    "activity": "moving ice house, set up/drill holes",
    "mets": 6
  },
  {
    "id": "act_19011",
    "category": "Winter Activities",
    "activity": "ice fishing, sitting",
    "mets": 2
  },
  {
    "id": "act_19018",
    "category": "Winter Activities",
    "activity": "skating, ice dancing",
    "mets": 14
  },
  {
    "id": "act_19020",
    "category": "Winter Activities",
    "activity": "skating, ice, 9 mph or less",
    "mets": 5.5
  },
  {
    "id": "act_19030",
    "category": "Winter Activities",
    "activity": "skating, ice, general (Taylor Code 360)",
    "mets": 7
  },
  {
    "id": "act_19040",
    "category": "Winter Activities",
    "activity": "skating, ice, rapidly, more than 9 mph, not competitive",
    "mets": 9
  },
  {
    "id": "act_19050",
    "category": "Winter Activities",
    "activity": "skating, speed, competitive",
    "mets": 13.3
  },
  {
    "id": "act_19060",
    "category": "Winter Activities",
    "activity": "ski jumping, climb up carrying skis",
    "mets": 7
  },
  {
    "id": "act_19075",
    "category": "Winter Activities",
    "activity": "skiing, general",
    "mets": 7
  },
  {
    "id": "act_19080",
    "category": "Winter Activities",
    "activity": "skiing, cross country, 2.5 mph, slow or light effort, ski walking",
    "mets": 6.8
  },
  {
    "id": "act_19090",
    "category": "Winter Activities",
    "activity": "skiing, cross country, 4.0-4.9 mph, moderate speed and effort, general",
    "mets": 9
  },
  {
    "id": "act_19100",
    "category": "Winter Activities",
    "activity": "skiing, cross country, 5.0-7.9 mph, brisk speed, vigorous effort",
    "mets": 12.5
  },
  {
    "id": "act_19110",
    "category": "Winter Activities",
    "activity": "skiing, cross country, >8.0 mph, elite skier, racing",
    "mets": 15
  },
  {
    "id": "act_19130",
    "category": "Winter Activities",
    "activity": "skiing, cross country, hard snow, uphill, maximum, snow mountaineering",
    "mets": 15.5
  },
  {
    "id": "act_19135",
    "category": "Winter Activities",
    "activity": "skiing, cross-country, skating",
    "mets": 13.3
  },
  {
    "id": "act_19140",
    "category": "Winter Activities",
    "activity": "skiing, cross-country, biathlon, skating technique",
    "mets": 13.5
  },
  {
    "id": "act_19150",
    "category": "Winter Activities",
    "activity": "skiing, downhill, alpine or snowboarding, light effort, active time only",
    "mets": 4.3
  },
  {
    "id": "act_19160",
    "category": "Winter Activities",
    "activity": "skiing, downhill, alpine or snowboarding, moderate effort, general, active time only",
    "mets": 5.3
  },
  {
    "id": "act_19170",
    "category": "Winter Activities",
    "activity": "skiing, downhill, vigorous effort, racing",
    "mets": 8
  },
  {
    "id": "act_19175",
    "category": "Winter Activities",
    "activity": "skiing, roller, elite racers",
    "mets": 12.5
  },
  {
    "id": "act_19180",
    "category": "Winter Activities",
    "activity": "sledding, tobogganing, bobsledding, luge (Taylor Code 370)",
    "mets": 7
  },
  {
    "id": "act_19190",
    "category": "Winter Activities",
    "activity": "snow shoeing, moderate effort",
    "mets": 5.3
  },
  {
    "id": "act_19192",
    "category": "Winter Activities",
    "activity": "snow shoeing, vigorous effort",
    "mets": 10
  },
  {
    "id": "act_19200",
    "category": "Winter Activities",
    "activity": "snowmobiling, driving, moderate",
    "mets": 3.5
  },
  {
    "id": "act_19202",
    "category": "Winter Activities",
    "activity": "snowmobiling, passenger",
    "mets": 2
  },
  {
    "id": "act_19252",
    "category": "Winter Activities",
    "activity": "snow shoveling, by hand, moderate effort",
    "mets": 5.3
  },
  {
    "id": "act_19254",
    "category": "Winter Activities",
    "activity": "snow shoveling, by hand, vigorous effort",
    "mets": 7.5
  },
  {
    "id": "act_19260",
    "category": "Winter Activities",
    "activity": "snow blower, walking and pushing",
    "mets": 2.5
  },
  {
    "id": "act_20000",
    "category": "Religious Activities",
    "activity": "sitting in church, in service, attending a ceremony, sitting quietly",
    "mets": 1.3
  },
  {
    "id": "act_20001",
    "category": "Religious Activities",
    "activity": "sitting, playing an instrument at church",
    "mets": 2
  },
  {
    "id": "act_20005",
    "category": "Religious Activities",
    "activity": "sitting in church, talking or singing, attending a ceremony, sitting, active participation",
    "mets": 1.8
  },
  {
    "id": "act_20010",
    "category": "Religious Activities",
    "activity": "sitting, reading religious materials at home",
    "mets": 1.3
  },
  {
    "id": "act_20015",
    "category": "Religious Activities",
    "activity": "standing quietly in church, attending a ceremony",
    "mets": 1.3
  },
  {
    "id": "act_20020",
    "category": "Religious Activities",
    "activity": "standing, singing in church, attending a ceremony, standing, active participation",
    "mets": 2
  },
  {
    "id": "act_20025",
    "category": "Religious Activities",
    "activity": "kneeling in church or at home, praying",
    "mets": 1.3
  },
  {
    "id": "act_20030",
    "category": "Religious Activities",
    "activity": "standing, talking in church",
    "mets": 1.8
  },
  {
    "id": "act_20035",
    "category": "Religious Activities",
    "activity": "walking in church",
    "mets": 2
  },
  {
    "id": "act_20036",
    "category": "Religious Activities",
    "activity": "walking, less than 2.0 mph, very slow",
    "mets": 2
  },
  {
    "id": "act_20037",
    "category": "Religious Activities",
    "activity": "walking, 3.0 mph, moderate speed, not carrying anything",
    "mets": 3.5
  },
  {
    "id": "act_20038",
    "category": "Religious Activities",
    "activity": "walking, 3.5 mph, brisk speed, not carrying anything",
    "mets": 4.3
  },
  {
    "id": "act_20039",
    "category": "Religious Activities",
    "activity": "walk/stand combination for religious purposes, usher",
    "mets": 2
  },
  {
    "id": "act_20040",
    "category": "Religious Activities",
    "activity": "praise with dance or run, spiritual dancing in church",
    "mets": 5
  },
  {
    "id": "act_20045",
    "category": "Religious Activities",
    "activity": "serving food at church",
    "mets": 2.5
  },
  {
    "id": "act_20046",
    "category": "Religious Activities",
    "activity": "preparing food at church",
    "mets": 2
  },
  {
    "id": "act_20047",
    "category": "Religious Activities",
    "activity": "washing dishes, cleaning kitchen at church",
    "mets": 3.3
  },
  {
    "id": "act_20050",
    "category": "Religious Activities",
    "activity": "eating at church",
    "mets": 1.5
  },
  {
    "id": "act_20055",
    "category": "Religious Activities",
    "activity": "eating/talking at church or standing eating, American Indian Feast days",
    "mets": 2
  },
  {
    "id": "act_20060",
    "category": "Religious Activities",
    "activity": "cleaning church",
    "mets": 3.3
  },
  {
    "id": "act_20061",
    "category": "Religious Activities",
    "activity": "general yard work at church",
    "mets": 4
  },
  {
    "id": "act_20065",
    "category": "Religious Activities",
    "activity": "standing, moderate effort (e.g., lifting heavy objects, assembling at fast rate)",
    "mets": 3.5
  },
  {
    "id": "act_20095",
    "category": "Religious Activities",
    "activity": "Standing, moderate-to-heavy effort, manual labor, lifting ≥ 50 lbs, heavy maintenance",
    "mets": 4.5
  },
  {
    "id": "act_20100",
    "category": "Religious Activities",
    "activity": "typing, electric, manual, or computer",
    "mets": 1.3
  },
  {
    "id": "act_21000",
    "category": "Volunteer Activities",
    "activity": "sitting, meeting, general, and/or with talking involved",
    "mets": 1.5
  },
  {
    "id": "act_21005",
    "category": "Volunteer Activities",
    "activity": "sitting, light office work, in general",
    "mets": 1.5
  },
  {
    "id": "act_21010",
    "category": "Volunteer Activities",
    "activity": "sitting, moderate work",
    "mets": 2.5
  },
  {
    "id": "act_21015",
    "category": "Volunteer Activities",
    "activity": "standing, light work (filing, talking, assembling)",
    "mets": 2.3
  },
  {
    "id": "act_21016",
    "category": "Volunteer Activities",
    "activity": "sitting, child care, only active periods",
    "mets": 2
  },
  {
    "id": "act_21017",
    "category": "Volunteer Activities",
    "activity": "standing, child care, only active periods",
    "mets": 3
  },
  {
    "id": "act_21018",
    "category": "Volunteer Activities",
    "activity": "walk/run play with children, moderate, only active periods",
    "mets": 3.5
  },
  {
    "id": "act_21019",
    "category": "Volunteer Activities",
    "activity": "walk/run play with children, vigorous, only active periods",
    "mets": 5.8
  },
  {
    "id": "act_21020",
    "category": "Volunteer Activities",
    "activity": "standing, light/moderate work (e.g., pack boxes, assemble/repair, set up chairs/furniture)",
    "mets": 3
  },
  {
    "id": "act_21025",
    "category": "Volunteer Activities",
    "activity": "standing, moderate (lifting 50 lbs., assembling at fast rate)",
    "mets": 3.5
  },
  {
    "id": "act_21030",
    "category": "Volunteer Activities",
    "activity": "standing, moderate/heavy work",
    "mets": 4.5
  },
  {
    "id": "act_21035",
    "category": "Volunteer Activities",
    "activity": "typing, electric, manual, or computer",
    "mets": 1.3
  },
  {
    "id": "act_21040",
    "category": "Volunteer Activities",
    "activity": "walking, less than 2.0 mph, very slow",
    "mets": 2
  },
  {
    "id": "act_21045",
    "category": "Volunteer Activities",
    "activity": "walking, 3.0 mph, moderate speed, not carrying anything",
    "mets": 3.5
  },
  {
    "id": "act_21050",
    "category": "Volunteer Activities",
    "activity": "walking, 3.5 mph, brisk speed, not carrying anything",
    "mets": 4.3
  },
  {
    "id": "act_21055",
    "category": "Volunteer Activities",
    "activity": "walking, 2.5 mph slowly and carrying objects less than 25 lbs",
    "mets": 3.5
  },
  {
    "id": "act_21060",
    "category": "Volunteer Activities",
    "activity": "walking, 3.0 mph moderately and carrying objects less than 25 lbs, pushing something",
    "mets": 4.5
  },
  {
    "id": "act_21065",
    "category": "Volunteer Activities",
    "activity": "walking, 3.5 mph, briskly and carrying objects less than 25 lbs",
    "mets": 4.8
  },
  {
    "id": "act_21070",
    "category": "Volunteer Activities",
    "activity": "walk/stand combination, for volunteer purposes",
    "mets": 3
  }
];

export const categories = Array.from(new Set(physicalActivities.map(a => a.category))).sort();

export function getActivitiesByCategory(category: string): PhysicalActivity[] {
  return physicalActivities.filter(a => a.category === category);
}

export function searchActivities(query: string): PhysicalActivity[] {
  const lowerQuery = query.toLowerCase();
  return physicalActivities.filter(a => 
    a.activity.toLowerCase().includes(lowerQuery) || 
    a.category.toLowerCase().includes(lowerQuery)
  );
}