const STORAGE_KEY = "refreshers-2027-mazemap-dots-v2";
const OLD_STORAGE_KEY = "refreshers-2027-room-map-v3";
const FAVOURITES_KEY = "refreshers-2027-map-favourites-v1";
const DATA_URL = "map-data.json";
const DEFAULT_DATA_UPDATED_AT = "2026-12-15T00:00:00Z";
const DEFAULT_MAZEMAP_URL = "https://use.mazemap.com/#v=1&config=lancaster&campusid=341&zlevel=1&center=-2.785104,54.012358&zoom=17.5";
const CANVAS = { width: 1600, height: 1600 * 1507 / 2048 };
const NATIVE_ZOOM = 2048 / CANVAS.width;
const STALLS_PER_PAGE = 25;
const TABLE_GRID_STEP = 0.5;
const MOBILE_QUERY = "(max-width: 720px)";
const FAIR_DAYS = [{id:"refreshers",label:"ReFreshers",date:"2027-01-12",displayDate:"Tuesday 12 January 2027"}];
const CATEGORY_COLORS = {
  Society: "#c66be0",
  Sport: "#4f8fe8",
  Support: "#4fcf91",
  Media: "#e84b61",
  Community: "#f4b84f",
  Performance: "#7f55c7",
  Creative: "#ff8a5b",
  Academic: "#24aaa8",
  Faith: "#9b77dd",
  Campaign: "#d777ca",
  Uncategorised: "#5b6170"
};
const LEGACY_CATEGORY_COLORS = {
  Society: "#c454e8",
  Sport: "#2d7ff9",
  Support: "#08a66a",
  Media: "#ef3340",
  Community: "#f2a900",
  Performance: "#7c3aed",
  Creative: "#f97316",
  Academic: "#00a3a3",
  Faith: "#8b5cf6",
  Campaign: "#db2777",
  Uncategorised: "#394456"
};
const DEFAULT_CATEGORIES = Object.entries(CATEGORY_COLORS).map(([name, color]) => ({ name, color }));

const bundledMap = {"version": 3, "updatedAt": "2026-12-15T00:00:00Z", "publishedAt": "2026-12-15T00:00:00Z", "mazeMapUrl": "https://use.mazemap.com/#v=1&config=lancaster&campusid=341&zlevel=1&center=-2.785104,54.012358&zoom=17.5", "categories": [{"name": "Commercial", "color": "#f393c7"}, {"name": "Find Your Cause", "color": "#ea4e57"}, {"name": "Find Your Community", "color": "#8da682"}, {"name": "Find Your Creative Side", "color": "#7e2f5b"}, {"name": "Find Your Future", "color": "#3db2b6"}, {"name": "Find Your Passion", "color": "#126170"}, {"name": "Find Your Team", "color": "#ef9468"}, {"name": "LUSU", "color": "#905bbd"}, {"name": "Uncategorised", "color": "#5b6170"}, {"name": "University", "color": "#b5121b"}], "tables": [{"id": "gh-01", "number": "GH-01", "x": 39, "y": 58.22, "location": "Great Hall"}, {"id": "gh-02", "number": "GH-02", "x": 40, "y": 58.22, "location": "Great Hall"}, {"id": "gh-03", "number": "GH-03", "x": 41, "y": 58.22, "location": "Great Hall"}, {"id": "gh-04", "number": "GH-04", "x": 44, "y": 58.22, "location": "Great Hall"}, {"id": "gh-05", "number": "GH-05", "x": 45, "y": 58.22, "location": "Great Hall"}, {"id": "gh-06", "number": "GH-06", "x": 46, "y": 58.22, "location": "Great Hall"}, {"id": "gh-07", "number": "GH-07", "x": 46.9, "y": 57.8, "location": "Great Hall"}, {"id": "gh-08", "number": "GH-08", "x": 46.9, "y": 56.1, "location": "Great Hall"}, {"id": "gh-09", "number": "GH-09", "x": 46.9, "y": 54.4, "location": "Great Hall"}, {"id": "gh-10", "number": "GH-10", "x": 46.9, "y": 52.7, "location": "Great Hall"}, {"id": "gh-11", "number": "GH-11", "x": 46.9, "y": 51, "location": "Great Hall"}, {"id": "gh-12", "number": "GH-12", "x": 46.9, "y": 47.4, "location": "Great Hall"}, {"id": "gh-13", "number": "GH-13", "x": 46.9, "y": 45.9, "location": "Great Hall"}, {"id": "gh-14", "number": "GH-14", "x": 46.9, "y": 44.4, "location": "Great Hall"}, {"id": "gh-15", "number": "GH-15", "x": 46.5, "y": 43.2, "location": "Great Hall"}, {"id": "gh-16", "number": "GH-16", "x": 45.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-17", "number": "GH-17", "x": 44.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-18", "number": "GH-18", "x": 43.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-19", "number": "GH-19", "x": 42.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-20", "number": "GH-20", "x": 41.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-21", "number": "GH-21", "x": 40.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-22", "number": "GH-22", "x": 39.5, "y": 42.1, "location": "Great Hall"}, {"id": "gh-23", "number": "GH-23", "x": 38.5, "y": 43.2, "location": "Great Hall"}, {"id": "gh-24", "number": "GH-24", "x": 38, "y": 47.4, "location": "Great Hall"}, {"id": "gh-25", "number": "GH-25", "x": 38, "y": 48.9, "location": "Great Hall"}, {"id": "gh-26", "number": "GH-26", "x": 38, "y": 50.4, "location": "Great Hall"}, {"id": "gh-27", "number": "GH-27", "x": 38, "y": 51.9, "location": "Great Hall"}, {"id": "gh-28", "number": "GH-28", "x": 38, "y": 53.4, "location": "Great Hall"}, {"id": "gh-29", "number": "GH-29", "x": 38, "y": 54.9, "location": "Great Hall"}, {"id": "gh-30", "number": "GH-30", "x": 38, "y": 56.4, "location": "Great Hall"}, {"id": "gh-31", "number": "GH-31", "x": 38, "y": 57.9, "location": "Great Hall"}, {"id": "gh-32", "number": "GH-32", "x": 39.5, "y": 55.2358, "location": "Great Hall"}, {"id": "gh-33", "number": "GH-33", "x": 39.5, "y": 53.9568, "location": "Great Hall"}, {"id": "gh-34", "number": "GH-34", "x": 39.5, "y": 52.6778, "location": "Great Hall"}, {"id": "gh-35", "number": "GH-35", "x": 39.5, "y": 51.3988, "location": "Great Hall"}, {"id": "gh-36", "number": "GH-36", "x": 39.5, "y": 50.1198, "location": "Great Hall"}, {"id": "gh-37", "number": "GH-37", "x": 39.5, "y": 48.8409, "location": "Great Hall"}, {"id": "gh-38", "number": "GH-38", "x": 39.5, "y": 47.5619, "location": "Great Hall"}, {"id": "gh-39", "number": "GH-39", "x": 39.5, "y": 46.2829, "location": "Great Hall"}, {"id": "gh-40", "number": "GH-40", "x": 39.5, "y": 44.6, "location": "Great Hall"}, {"id": "gh-41", "number": "GH-41", "x": 41, "y": 44.6, "location": "Great Hall"}, {"id": "gh-42", "number": "GH-42", "x": 41.5, "y": 46.2829, "location": "Great Hall"}, {"id": "gh-43", "number": "GH-43", "x": 41.5, "y": 47.5619, "location": "Great Hall"}, {"id": "gh-44", "number": "GH-44", "x": 41.5, "y": 48.8409, "location": "Great Hall"}, {"id": "gh-45", "number": "GH-45", "x": 38, "y": 44.4, "location": "Great Hall"}, {"id": "gh-46", "number": "GH-46", "x": 41.5, "y": 50.1198, "location": "Great Hall"}, {"id": "gh-47", "number": "GH-47", "x": 41.5, "y": 51.3988, "location": "Great Hall"}, {"id": "gh-48", "number": "GH-48", "x": 41.5, "y": 52.6778, "location": "Great Hall"}, {"id": "gh-49", "number": "GH-49", "x": 41.5, "y": 53.9568, "location": "Great Hall"}, {"id": "gh-50", "number": "GH-50", "x": 41.5, "y": 55.2358, "location": "Great Hall"}, {"id": "gh-51", "number": "GH-51", "x": 41.5, "y": 56.9, "location": "Great Hall"}, {"id": "gh-52", "number": "GH-52", "x": 40, "y": 56.9, "location": "Great Hall"}, {"id": "gh-53", "number": "GH-53", "x": 43.5, "y": 55.2358, "location": "Great Hall"}, {"id": "gh-54", "number": "GH-54", "x": 43.5, "y": 53.9568, "location": "Great Hall"}, {"id": "gh-55", "number": "GH-55", "x": 43.5, "y": 52.6778, "location": "Great Hall"}, {"id": "gh-56", "number": "GH-56", "x": 43.5, "y": 51.3988, "location": "Great Hall"}, {"id": "gh-57", "number": "GH-57", "x": 43.5, "y": 50.1198, "location": "Great Hall"}, {"id": "gh-58", "number": "GH-58", "x": 43.5, "y": 48.8409, "location": "Great Hall"}, {"id": "gh-59", "number": "GH-59", "x": 43.5, "y": 47.5619, "location": "Great Hall"}, {"id": "gh-60", "number": "GH-60", "x": 43.5, "y": 46.2829, "location": "Great Hall"}, {"id": "gh-61", "number": "GH-61", "x": 44, "y": 44.6, "location": "Great Hall"}, {"id": "gh-62", "number": "GH-62", "x": 45, "y": 45.4303, "location": "Great Hall"}, {"id": "gh-63", "number": "GH-63", "x": 45.5, "y": 46.2829, "location": "Great Hall"}, {"id": "gh-64", "number": "GH-64", "x": 45.5, "y": 47.5619, "location": "Great Hall"}, {"id": "gh-65", "number": "GH-65", "x": 45.5, "y": 48.8409, "location": "Great Hall"}, {"id": "gh-66", "number": "GH-66", "x": 45.5, "y": 50.1198, "location": "Great Hall"}, {"id": "gh-67", "number": "GH-67", "x": 45.5, "y": 51.3988, "location": "Great Hall"}, {"id": "gh-68", "number": "GH-68", "x": 45.5, "y": 52.6778, "location": "Great Hall"}, {"id": "gh-69", "number": "GH-69", "x": 45.5, "y": 53.9568, "location": "Great Hall"}, {"id": "gh-70", "number": "GH-70", "x": 45.5, "y": 55.2358, "location": "Great Hall"}, {"id": "gh-71", "number": "GH-71", "x": 45, "y": 56.9, "location": "Great Hall"}, {"id": "gh-72", "number": "GH-72", "x": 43.5, "y": 56.9, "location": "Great Hall"}, {"id": "gh-73", "number": "GH-73", "x": 38, "y": 45.9, "location": "Great Hall"}, {"id": "gh-74", "number": "GH-74", "x": 42.5, "y": 39.888, "location": "Great Hall"}, {"id": "nt-01", "number": "NT-01", "x": 51.5, "y": 61.7, "location": "Nuffield Theatre"}, {"id": "nt-02", "number": "NT-02", "x": 51.5, "y": 60, "location": "Nuffield Theatre"}, {"id": "nt-03", "number": "NT-03", "x": 51.5, "y": 58.3, "location": "Nuffield Theatre"}, {"id": "nt-04", "number": "NT-04", "x": 51.5, "y": 56.6, "location": "Nuffield Theatre"}, {"id": "nt-05", "number": "NT-05", "x": 51.6, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-06", "number": "NT-06", "x": 52.72, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-07", "number": "NT-07", "x": 53.84, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-08", "number": "NT-08", "x": 54.96, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-09", "number": "NT-09", "x": 56.08, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-10", "number": "NT-10", "x": 57.2, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-11", "number": "NT-11", "x": 58.32, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-12", "number": "NT-12", "x": 59.44, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-13", "number": "NT-13", "x": 60.56, "y": 55.3, "location": "Nuffield Theatre"}, {"id": "nt-14", "number": "NT-14", "x": 60.6, "y": 56.8, "location": "Nuffield Theatre"}, {"id": "nt-15", "number": "NT-15", "x": 60.6, "y": 58.35, "location": "Nuffield Theatre"}, {"id": "nt-16", "number": "NT-16", "x": 60.6, "y": 59.9, "location": "Nuffield Theatre"}, {"id": "nt-17", "number": "NT-17", "x": 60.6, "y": 61.45, "location": "Nuffield Theatre"}, {"id": "nt-18", "number": "NT-18", "x": 60.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-19", "number": "NT-19", "x": 59.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-20", "number": "NT-20", "x": 58.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-21", "number": "NT-21", "x": 57.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-22", "number": "NT-22", "x": 56.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-23", "number": "NT-23", "x": 55.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-24", "number": "NT-24", "x": 53.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-25", "number": "NT-25", "x": 52.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "nt-26", "number": "NT-26", "x": 54.5, "y": 63, "location": "Nuffield Theatre"}, {"id": "uf-01", "number": "UF-01", "x": 46.5, "y": 62, "location": "Upper Foyer"}, {"id": "uf-02", "number": "UF-02", "x": 47, "y": 63.7623, "location": "Upper Foyer"}, {"id": "uf-03", "number": "UF-03", "x": 50, "y": 67.1729, "location": "Upper Foyer"}, {"id": "uf-04", "number": "UF-04", "x": 51, "y": 67.1729, "location": "Upper Foyer"}, {"id": "lf-01", "number": "LF-01", "x": 43.5, "y": 66.5, "location": "Lower Foyer"}, {"id": "lf-02", "number": "LF-02", "x": 42.3, "y": 64.5, "location": "Lower Foyer"}, {"id": "lf-03", "number": "LF-03", "x": 43, "y": 62, "location": "Lower Foyer"}, {"id": "lf-04", "number": "LF-04", "x": 44, "y": 63, "location": "Lower Foyer"}, {"id": "lf-05", "number": "LF-05", "x": 43.5, "y": 62.5, "location": "Lower Foyer"}, {"id": "lf-06", "number": "LF-06", "x": 41, "y": 66.5, "location": "Lower Foyer"}, {"id": "lf-07", "number": "LF-07", "x": 45.5, "y": 68.4519, "location": "Lower Foyer"}, {"id": "nf-26", "number": "NF-26", "x": 56, "y": 59.0727, "location": "Nuffield Theatre"}], "fairDays": [{"id": "refreshers", "stalls": [{"id": "musical-theatre", "name": "Musical Theatre", "category": "Find Your Creative Side", "tableId": "gh-15", "featured": false, "instagramUrl": "https://www.instagram.com/lumtsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15347"}, {"id": "theatre-group-lutg", "name": "Theatre Group: LUTG", "category": "Find Your Creative Side", "tableId": "gh-16", "featured": false, "instagramUrl": "https://www.instagram.com/theatregroup/", "rubricUrl": "https://lusu.hellorubric.com/?s=15316"}, {"id": "la1tv", "name": "LA1TV", "category": "Find Your Creative Side", "tableId": "gh-17", "featured": false, "instagramUrl": "https://www.instagram.com/la1tv/", "rubricUrl": "https://lusu.hellorubric.com/?s=15230"}, {"id": "ballroom-dancing", "name": "Ballroom Dancing", "category": "Find Your Creative Side", "tableId": "gh-18", "featured": false, "instagramUrl": "https://www.instagram.com/lu.bds/", "rubricUrl": "https://lusu.hellorubric.com/?s=15295"}, {"id": "scan", "name": "SCAN", "category": "Find Your Creative Side", "tableId": "gh-19", "featured": false, "instagramUrl": "https://www.instagram.com/scanlancaster/", "rubricUrl": "https://lusu.hellorubric.com/?s=15191"}, {"id": "bailrigg-fm", "name": "Bailrigg FM", "category": "Find Your Creative Side", "tableId": "gh-20", "featured": false, "instagramUrl": "https://www.instagram.com/bailrigg_fm/", "rubricUrl": "https://lusu.hellorubric.com/?s=15173"}, {"id": "dance-ludans", "name": "Dance: LUDanS", "category": "Find Your Creative Side", "tableId": "gh-21", "featured": false, "instagramUrl": "https://www.instagram.com/ludansuk/", "rubricUrl": "https://lusu.hellorubric.com/?s=15362"}, {"id": "folk", "name": "Folk", "category": "Find Your Creative Side", "tableId": "gh-22", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterfolksociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15333"}, {"id": "amateur-music-performing-luamps", "name": "Amateur Music Performing: LUAMPS", "category": "Find Your Creative Side", "tableId": "gh-23", "featured": false, "instagramUrl": "https://www.instagram.com/l.u.sing/", "rubricUrl": "https://lusu.hellorubric.com/?s=15178"}, {"id": "film", "name": "Film", "category": "Find Your Creative Side", "tableId": "gh-14", "featured": false, "instagramUrl": "https://www.instagram.com/lu_filmsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15378"}, {"id": "up-north-arts", "name": "UP North Arts", "category": "Find Your Creative Side", "tableId": "gh-13", "featured": false, "instagramUrl": "https://www.instagram.com/upnorthartsuna/", "rubricUrl": "https://lusu.hellorubric.com/?s=15386"}, {"id": "fashion", "name": "ISSUE Fashion", "category": "Find Your Creative Side", "tableId": "gh-12", "featured": false, "instagramUrl": "https://www.instagram.com/lufashionsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15238"}, {"id": "entrepreneurs", "name": "Entrepreneurs", "category": "Find Your Future", "tableId": "gh-11", "featured": false, "instagramUrl": "https://www.instagram.com/lu.entrepreneurshipsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15359"}, {"id": "junior-lawyers-against-poverty", "name": "Junior Lawyers Against Poverty", "category": "Find Your Cause", "tableId": "gh-10", "featured": false, "instagramUrl": "https://www.instagram.com/lancaster_jlap/", "rubricUrl": "https://lusu.hellorubric.com/?s=15180"}, {"id": "accounting", "name": "Accounting", "category": "Find Your Future", "tableId": "gh-09", "featured": false, "instagramUrl": "https://www.instagram.com/luacsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15182"}, {"id": "women-in-business", "name": "Women in Business", "category": "Find Your Future", "tableId": "gh-08", "featured": false, "instagramUrl": "https://www.instagram.com/luwomeninbusiness/", "rubricUrl": "https://lusu.hellorubric.com/?s=15363"}, {"id": "economics-finance", "name": "Economics & Finance", "category": "Find Your Future", "tableId": "gh-07", "featured": false, "instagramUrl": "https://www.instagram.com/lueconomicssociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15375"}, {"id": "cricket-women-s-club", "name": "Cricket (Women's) Club", "category": "Find Your Team", "tableId": "gh-45", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15261"}, {"id": "rugby-union-women-s-club", "name": "Rugby Union (Women's) Club", "category": "Find Your Team", "tableId": "gh-73", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15199"}, {"id": "rugby-league-men-s-club", "name": "Rugby League (Men's) Club", "category": "Find Your Team", "tableId": "gh-24", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15203"}, {"id": "american-football-club", "name": "American Football Club", "category": "Find Your Team", "tableId": "gh-25", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15163"}, {"id": "football-women-s-club", "name": "Football (Women's) Club", "category": "Find Your Team", "tableId": "gh-26", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15283"}, {"id": "basketball-men-s-club", "name": "Basketball (Men's) Club", "category": "Find Your Team", "tableId": "gh-27", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15310"}, {"id": "volleyball-club", "name": "Volleyball Club", "category": "Find Your Team", "tableId": "gh-28", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15371"}, {"id": "badminton-society", "name": "Badminton Society", "category": "Find Your Team", "tableId": "gh-29", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15321"}, {"id": "swimming-waterpolo-club", "name": "Swimming & Waterpolo Club", "category": "Find Your Team", "tableId": "gh-30", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15192"}, {"id": "underwater-hockey-club", "name": "Underwater Hockey Club", "category": "Find Your Team", "tableId": "gh-31", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15236"}, {"id": "snap-fitness", "name": "Snap Fitness", "category": "Commercial", "tableId": "gh-06", "featured": false, "instagramUrl": "", "rubricUrl": ""}, {"id": "pro-wrestling", "name": "Pro Wrestling", "category": "Find Your Team", "tableId": "gh-05", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterwrestlesoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15398"}, {"id": "snowsports-club", "name": "Snowsports Club", "category": "Find Your Team", "tableId": "gh-03", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15391"}, {"id": "pool-snooker-club", "name": "Pool & Snooker Club", "category": "Find Your Team", "tableId": "gh-02", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15186"}, {"id": "korfball-club", "name": "Korfball Club", "category": "Find Your Team", "tableId": "gh-01", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15294"}, {"id": "board-and-tabletop-game-lubats", "name": "Board and Tabletop Game: LUBATS", "category": "Find Your Passion", "tableId": "gh-63", "featured": false, "instagramUrl": "https://www.instagram.com/lubats_lancaster/", "rubricUrl": "https://lusu.hellorubric.com/?s=15219"}, {"id": "roleplaying-lurps", "name": "Roleplaying: LURPS", "category": "Find Your Passion", "tableId": "gh-64", "featured": false, "instagramUrl": "https://www.instagram.com/hellolurps/", "rubricUrl": "https://lusu.hellorubric.com/?s=15358"}, {"id": "book-club", "name": "Book Club", "category": "Find Your Passion", "tableId": "gh-65", "featured": false, "instagramUrl": "https://www.instagram.com/lancsbookclub/", "rubricUrl": "https://lusu.hellorubric.com/?s=15278"}, {"id": "baking", "name": "Baking", "category": "Find Your Passion", "tableId": "gh-66", "featured": false, "instagramUrl": "https://www.instagram.com/lubakingsociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15272"}, {"id": "real-ale-and-cider", "name": "Real Ale and Cider", "category": "Find Your Passion", "tableId": "gh-67", "featured": false, "instagramUrl": "https://www.instagram.com/lurealaleandcidersoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15228"}, {"id": "debating", "name": "Debating", "category": "Find Your Future", "tableId": "gh-68", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterdebatingunion/", "rubricUrl": "https://lusu.hellorubric.com/?s=15243"}, {"id": "criminology", "name": "Criminology", "category": "Find Your Future", "tableId": "gh-69", "featured": false, "instagramUrl": "https://www.instagram.com/lucrimsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15239"}, {"id": "model-united-nations", "name": "Model United Nations", "category": "Find Your Future", "tableId": "gh-70", "featured": false, "instagramUrl": "https://www.instagram.com/lancastermodelun/", "rubricUrl": "https://lusu.hellorubric.com/?s=15171"}, {"id": "feminist", "name": "Feminist", "category": "Find Your Cause", "tableId": "gh-60", "featured": false, "instagramUrl": "https://www.instagram.com/lufeministsociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15198"}, {"id": "femtech", "name": "FemTech", "category": "Find Your Future", "tableId": "gh-59", "featured": false, "instagramUrl": "https://www.instagram.com/lufemtech/", "rubricUrl": "https://lusu.hellorubric.com/?s=15210"}, {"id": "medtech", "name": "MedTech", "category": "Find Your Future", "tableId": "gh-58", "featured": false, "instagramUrl": "https://www.instagram.com/lumedtech/", "rubricUrl": "https://lusu.hellorubric.com/?s=15273"}, {"id": "lgbtq-forum", "name": "LGBTQ+ Community", "category": "Find Your Cause", "tableId": "gh-57", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterlgbtq/", "rubricUrl": "https://lusu.hellorubric.com/?s=15212"}, {"id": "accessibility-forum", "name": "Accessibility Community", "category": "Find Your Cause", "tableId": "gh-56", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15308"}, {"id": "student-action-for-refugees", "name": "Student Action for Refugees (STAR)", "category": "Find Your Cause", "tableId": "gh-55", "featured": false, "instagramUrl": "https://www.instagram.com/lancaster_star/", "rubricUrl": "https://lusu.hellorubric.com/?s=15290"}, {"id": "engineering", "name": "Engineering", "category": "Find Your Future", "tableId": "gh-54", "featured": false, "instagramUrl": "https://www.instagram.com/luengsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15244"}, {"id": "natural-sciences", "name": "Natural Sciences", "category": "Find Your Future", "tableId": "gh-53", "featured": false, "instagramUrl": "https://www.instagram.com/lu_natscisoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15297"}, {"id": "women-in-stem", "name": "Women in STEM", "category": "Find Your Future", "tableId": "gh-42", "featured": false, "instagramUrl": "https://www.instagram.com/lancsuni_wacsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15322"}, {"id": "computer-science", "name": "Computer Science", "category": "Find Your Future", "tableId": "gh-43", "featured": false, "instagramUrl": "https://www.instagram.com/lucompsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15344"}, {"id": "lec", "name": "LEC", "category": "Find Your Future", "tableId": "gh-44", "featured": false, "instagramUrl": "https://www.instagram.com/lec_soc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15209"}, {"id": "defying-dementia", "name": "Defying Dementia", "category": "Find Your Cause", "tableId": "gh-46", "featured": false, "instagramUrl": "https://www.instagram.com/defyingdementialu/", "rubricUrl": "https://lusu.hellorubric.com/?s=15291"}, {"id": "edible-campus", "name": "Edible Campus", "category": "Find Your Cause", "tableId": "gh-47", "featured": false, "instagramUrl": "https://www.instagram.com/ediblecampuslu/", "rubricUrl": "https://lusu.hellorubric.com/?s=15237"}, {"id": "climate-action", "name": "Climate Action", "category": "Find Your Cause", "tableId": "gh-48", "featured": false, "instagramUrl": "https://www.instagram.com/luclimateactionsociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15311"}, {"id": "hiking", "name": "Hiking", "category": "Find Your Passion", "tableId": "gh-49", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterhikingclub/", "rubricUrl": "https://lusu.hellorubric.com/?s=15281"}, {"id": "mountaineering", "name": "Mountaineering", "category": "Find Your Passion", "tableId": "gh-50", "featured": false, "instagramUrl": "https://www.instagram.com/lancaster_lumc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15332"}, {"id": "parkour-tricking", "name": "Parkour & Tricking", "category": "Find Your Team", "tableId": "gh-39", "featured": false, "instagramUrl": "https://www.instagram.com/lupatsparkour/", "rubricUrl": "https://lusu.hellorubric.com/?s=15268"}, {"id": "pole-fitness", "name": "Pole Fitness", "category": "Find Your Team", "tableId": "gh-38", "featured": false, "instagramUrl": "https://www.instagram.com/lugotpole/", "rubricUrl": "https://lusu.hellorubric.com/?s=15269"}, {"id": "kickboxing-club", "name": "Kickboxing Club", "category": "Find Your Team", "tableId": "gh-37", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15337"}, {"id": "wing-chun", "name": "Wing Chun", "category": "Find Your Team", "tableId": "gh-36", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterwingchun/", "rubricUrl": "https://lusu.hellorubric.com/?s=15299"}, {"id": "taekwondo-club", "name": "Taekwondo Club", "category": "Find Your Team", "tableId": "gh-35", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15195"}, {"id": "fitness", "name": "Calisthenics", "category": "Find Your Team", "tableId": "gh-34", "featured": false, "instagramUrl": "https://www.instagram.com/lu_fitnesssociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15317"}, {"id": "student-scouts-and-guides-ssago", "name": "Student Scouts And Guides: SSAGO", "category": "Find Your Passion", "tableId": "gh-33", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterssago/", "rubricUrl": "https://lusu.hellorubric.com/?s=15208"}, {"id": "scuba-divers", "name": "Scuba Divers", "category": "Find Your Passion", "tableId": "gh-32", "featured": false, "instagramUrl": "https://www.instagram.com/luscuba/", "rubricUrl": "https://lusu.hellorubric.com/?s=15262"}, {"id": "ballet", "name": "Ballet", "category": "Find Your Creative Side", "tableId": "gh-61", "featured": false, "instagramUrl": "https://www.instagram.com/lu.balletsociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15214"}, {"id": "salsa", "name": "Salsa", "category": "Find Your Creative Side", "tableId": "gh-41", "featured": false, "instagramUrl": "https://www.instagram.com/salsasocietylancs/", "rubricUrl": "https://lusu.hellorubric.com/?s=15389"}, {"id": "swing-dance", "name": "Swing Dance", "category": "Find Your Creative Side", "tableId": "gh-40", "featured": false, "instagramUrl": "https://www.instagram.com/lusdance/", "rubricUrl": "https://lusu.hellorubric.com/?s=15233"}, {"id": "first-aid", "name": "First Aid", "category": "Find Your Cause", "tableId": "gh-71", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterfirstaid/", "rubricUrl": "https://lusu.hellorubric.com/?s=15309"}, {"id": "cartmel", "name": "Cartmel College", "category": "University", "instagramUrl": "", "tableId": "gh-72", "featured": false, "rubricUrl": "https://lusu.hellorubric.com/?s=15226"}, {"id": "speleological", "name": "Speleological", "category": "Find Your Passion", "tableId": "gh-51", "featured": false, "instagramUrl": "https://www.instagram.com/luss_caving/", "rubricUrl": "https://lusu.hellorubric.com/?s=15206"}, {"id": "canoe-club", "name": "Canoe Club", "category": "Find Your Team", "tableId": "gh-52", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15255"}, {"id": "acapella", "name": "Acapella", "category": "Find Your Creative Side", "tableId": "gh-74", "featured": false, "instagramUrl": "https://www.instagram.com/lu.acappellasoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15298"}, {"id": "sport-lancaster", "name": "Sport Lancaster", "category": "University", "tableId": "lf-02", "featured": false, "instagramUrl": "", "rubricUrl": ""}, {"id": "latin-america", "name": "Latin America", "category": "Find Your Community", "tableId": "nt-14", "featured": false, "instagramUrl": "https://www.instagram.com/latinamerican_society/", "rubricUrl": "https://lusu.hellorubric.com/?s=15360"}, {"id": "tamil-mallu", "name": "Tamil & Mallu", "category": "Find Your Community", "tableId": "nt-15", "featured": false, "instagramUrl": "https://www.instagram.com/lancstamilandmallusoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15245"}, {"id": "islamic", "name": "Islamic", "category": "Find Your Community", "tableId": "nt-16", "featured": false, "instagramUrl": "https://www.instagram.com/lancsisoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15161"}, {"id": "catholic", "name": "Catholic", "category": "Find Your Community", "tableId": "nt-17", "featured": false, "instagramUrl": "https://www.instagram.com/lancathsoc/", "rubricUrl": "https://lusu.hellorubric.com/?s=15166"}, {"id": "christian-union", "name": "Christian Union", "category": "Find Your Community", "tableId": "nt-18", "featured": false, "instagramUrl": "https://www.instagram.com/lancscu/", "rubricUrl": "https://lusu.hellorubric.com/?s=15374"}, {"id": "balkan-eastern-european", "name": "Balkan & Eastern European", "category": "Find Your Community", "tableId": "nt-13", "featured": false, "instagramUrl": "https://www.instagram.com/lancsbees/", "rubricUrl": "https://lusu.hellorubric.com/?s=15338"}, {"id": "russian-speaking", "name": "Russian Speaking", "category": "Find Your Community", "tableId": "nt-12", "featured": false, "instagramUrl": "https://www.instagram.com/rss_lancasteruni/", "rubricUrl": "https://lusu.hellorubric.com/?s=15221"}, {"id": "taiwanese", "name": "Taiwanese", "category": "Find Your Community", "instagramUrl": "", "tableId": "nt-11", "featured": false, "rubricUrl": "https://lusu.hellorubric.com/?s=15334"}, {"id": "arab", "name": "Arab", "category": "Find Your Community", "tableId": "nt-10", "featured": false, "instagramUrl": "https://www.instagram.com/luarabsociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15284"}, {"id": "liberal-democrats", "name": "Liberal Democrats", "category": "Find Your Cause", "tableId": "nt-09", "featured": false, "instagramUrl": "https://www.instagram.com/lulibdems/", "rubricUrl": "https://lusu.hellorubric.com/?s=15346"}, {"id": "politics", "name": "Politics", "category": "Find Your Future", "tableId": "nt-08", "featured": false, "instagramUrl": "https://www.instagram.com/lupolisociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15267"}, {"id": "conservative", "name": "Conservative", "category": "Find Your Cause", "tableId": "nt-07", "featured": false, "instagramUrl": "https://www.instagram.com/lanunicons/", "rubricUrl": "https://lusu.hellorubric.com/?s=15185"}, {"id": "young-greens", "name": "Young Greens", "category": "Find Your Cause", "tableId": "nt-06", "featured": false, "instagramUrl": "https://www.instagram.com/luyounggreens/", "rubricUrl": "https://lusu.hellorubric.com/?s=15194"}, {"id": "communists", "name": "Communists", "category": "Find Your Cause", "tableId": "nt-05", "featured": false, "instagramUrl": "https://www.instagram.com/lancaster.communists/", "rubricUrl": "https://lusu.hellorubric.com/?s=15205"}, {"id": "magic-and-circus", "name": "Magic and Circus", "category": "Find Your Creative Side", "tableId": "nt-04", "featured": false, "instagramUrl": "", "rubricUrl": "https://lusu.hellorubric.com/?s=15351"}, {"id": "motorsport", "name": "Motorsport", "category": "Find Your Passion", "tableId": "nt-03", "featured": false, "instagramUrl": "https://www.instagram.com/lancastermotorsport/", "rubricUrl": "https://lusu.hellorubric.com/?s=15235"}, {"id": "living-history", "name": "Living History", "category": "Find Your Passion", "tableId": "nt-02", "featured": false, "instagramUrl": "https://www.instagram.com/lulivinghistorysociety/", "rubricUrl": "https://lusu.hellorubric.com/?s=15167"}, {"id": "lego", "name": "Lego", "category": "Find Your Passion", "tableId": "nt-01", "featured": false, "instagramUrl": "https://www.instagram.com/lancasterlego/", "rubricUrl": "https://lusu.hellorubric.com/?s=15402"}, {"id": "the-sugarhouse", "name": "The Sugarhouse", "category": "LUSU", "tableId": "nt-21", "featured": false, "instagramUrl": "", "rubricUrl": ""}, {"id": "nw", "name": "North West Ambulance Service", "category": "Find Your Cause", "instagramUrl": "", "tableId": "nt-22", "featured": false, "rubricUrl": ""}, {"id": "wellbeing", "name": "Wellbeing Partnership", "category": "University", "instagramUrl": "", "tableId": "nt-23", "featured": false, "rubricUrl": ""}, {"id": "university-of-law", "name": "University of Law", "category": "University", "tableId": "nt-26", "featured": false, "instagramUrl": "", "rubricUrl": ""}, {"id": "gk-telecom", "name": "GK Telecom", "category": "Commercial", "tableId": "nt-24", "featured": false, "instagramUrl": "", "rubricUrl": ""}, {"id": "the-woodland-trust", "name": "The Woodland Trust", "category": "Commercial", "tableId": "nt-25", "featured": false, "instagramUrl": "", "rubricUrl": ""}]}]};
const demoTables = bundledMap.tables;
const demoStalls = [];
let state = loadState();
let mode = "visitor";
let selectedTableId = "";
let selectedStallId = "";
let selectedAnnotationId = "";
let hoverTableId = "";
let hoverPreviewTableId = "";
let zoom = 1;
let initialMapFocusDone = false;
let lastGestureScale = 1;
let nativeGestureActive = false;
let pendingPinchZoom = null;
let pinchZoomFrame = 0;
const activeTouchPointers = new Map();
let touchPanStart = null;
let touchPinchStart = null;
let mousePanStart = null;
let annotationDrawMode = false;
let annotationDragStart = null;
let annotationJustDrew = false;
let tableDragSuppressClick = false;
let mapPanSuppressClick = false;
let annotationDragSuppressClick = false;
let annotationInteractionSuppressCanvasClick = false;
let openPanel = "";
let stallPage = 1;
let selectedCategoryName = "";
let categoryDraftMode = false;
let singleTablePlacementMode = false;
let bulkTablePlacementMode = false;
let unassignedFilter = false;
let favouritesOnly = false;
let applyingUrlState = false;
let localDraft = false;
let publishedDataUpdatedAt = "";
let multiSelectMode = false;
const selectedTableIds = new Set();
let favourites = loadFavourites();

const els = {
  modeButtons: document.querySelectorAll(".mode-button"),
  searchInput: document.querySelector("#searchInput"),
  categoryFilter: document.querySelector("#categoryFilter"),
  categoryFilterButton: document.querySelector("#categoryFilterButton"),
  categoryFilterLabel: document.querySelector("#categoryFilterLabel"),
  categoryFilterMenu: document.querySelector("#categoryFilterMenu"),
  clearSearch: document.querySelector("#clearSearch"),
  mazeMapLink: document.querySelector("#mazeMapLink"),
  openDirectory: document.querySelector("#openDirectory"),
  favouritesFilter: document.querySelector("#favouritesFilter"),
  unassignedFilter: document.querySelector("#unassignedFilter"),
  openBuilderTools: document.querySelector("#openBuilderTools"),
  openBulkTableManager: document.querySelector("#openBulkTableManager"),
  openStallManager: document.querySelector("#openStallManager"),
  openCategoryManager: document.querySelector("#openCategoryManager"),
  daySwitcher: document.querySelector("#daySwitcher"),
  dayTitle: document.querySelector("#dayTitle"),
  dayDate: document.querySelector("#dayDate"),
  fairContextLabel: document.querySelector("#fairContextLabel"),
  lastUpdated: document.querySelector("#lastUpdated"),
  versionStatus: document.querySelector("#versionStatus"),
  bulkTableDialog: document.querySelector("#bulkTableDialog"),
  stallManagerDialog: document.querySelector("#stallManagerDialog"),
  categoryManagerDialog: document.querySelector("#categoryManagerDialog"),
  sidePanel: document.querySelector("#sidePanel"),
  mapViewport: document.querySelector("#mapViewport"),
  mapCanvas: document.querySelector("#mapCanvas"),
  zoomSurface: document.querySelector("#zoomSurface"),
  mazeMapFrame: document.querySelector("#mazeMapFrame"),
  annotationLayer: document.querySelector("#annotationLayer"),
  tableLayer: document.querySelector("#tableLayer"),
  stallInfoCard: document.querySelector("#stallInfoCard"),
  zoomOut: document.querySelector("#zoomOut"),
  zoomIn: document.querySelector("#zoomIn"),
  zoomLevel: document.querySelector("#zoomLevel"),
  multiSelectBar: document.querySelector("#multiSelectBar"),
  toggleMultiSelect: document.querySelector("#toggleMultiSelect"),
  multiSelectCount: document.querySelector("#multiSelectCount"),
  clearMultiSelect: document.querySelector("#clearMultiSelect"),
  deleteMultiSelect: document.querySelector("#deleteMultiSelect"),
  stallList: document.querySelector("#stallList"),
  resultCount: document.querySelector("#resultCount"),
  stallPageStatus: document.querySelector("#stallPageStatus"),
  prevStallPage: document.querySelector("#prevStallPage"),
  nextStallPage: document.querySelector("#nextStallPage"),
  closeDirectory: document.querySelector("#closeDirectory"),
  builderPanel: document.querySelector("#builderPanel"),
  closeBuilderTools: document.querySelector("#closeBuilderTools"),
  tableForm: document.querySelector("#tableForm"),
  tableId: document.querySelector("#tableId"),
  tableNumber: document.querySelector("#tableNumber"),
  tableLocation: document.querySelector("#tableLocation"),
  tableHint: document.querySelector("#tableHint"),
  saveTable: document.querySelector("#saveTable"),
  newTable: document.querySelector("#newTable"),
  placeSingleTable: document.querySelector("#placeSingleTable"),
  deleteTable: document.querySelector("#deleteTable"),
  bulkTableForm: document.querySelector("#bulkTableForm"),
  bulkTablePrefix: document.querySelector("#bulkTablePrefix"),
  bulkTableCount: document.querySelector("#bulkTableCount"),
  bulkTableStart: document.querySelector("#bulkTableStart"),
  bulkTableSpacing: document.querySelector("#bulkTableSpacing"),
  bulkTableLocation: document.querySelector("#bulkTableLocation"),
  bulkTableHint: document.querySelector("#bulkTableHint"),
  placeBulkTables: document.querySelector("#placeBulkTables"),
  quickRoom: document.querySelector("#quickRoom"),
  quickArrow: document.querySelector("#quickArrow"),
  quickLabel: document.querySelector("#quickLabel"),
  quickFacility: document.querySelector("#quickFacility"),
  stallForm: document.querySelector("#stallForm"),
  stallId: document.querySelector("#stallId"),
  stallName: document.querySelector("#stallName"),
  stallCategory: document.querySelector("#stallCategory"),
  categoryOptions: document.querySelector("#categoryOptions"),
  stallTable: document.querySelector("#stallTable"),
  stallFeatured: document.querySelector("#stallFeatured"),
  editStatus: document.querySelector("#editStatus"),
  saveStall: document.querySelector("#saveStall"),
  newStall: document.querySelector("#newStall"),
  deleteStall: document.querySelector("#deleteStall"),
  builderStallSearch: document.querySelector("#builderStallSearch"),
  builderStallList: document.querySelector("#builderStallList"),
  builderStallForm: document.querySelector("#builderStallForm"),
  builderStallId: document.querySelector("#builderStallId"),
  builderStallName: document.querySelector("#builderStallName"),
  builderStallCategory: document.querySelector("#builderStallCategory"),
  builderStallTable: document.querySelector("#builderStallTable"),
  rubric: document.querySelector("#builderRubric"),
  builderStallInstagram: document.querySelector("#builderStallInstagram"),
  builderStallFeatured: document.querySelector("#builderStallFeatured"),
  newBuilderStall: document.querySelector("#newBuilderStall"),
  deleteBuilderStall: document.querySelector("#deleteBuilderStall"),
  bulkStallCreateForm: document.querySelector("#bulkStallCreateForm"),
  bulkStallCreateText: document.querySelector("#bulkStallCreateText"),
  bulkForm: document.querySelector("#bulkForm"),
  bulkStalls: document.querySelector("#bulkStalls"),
  bulkAssign: document.querySelector("#bulkAssign"),
  categoryForm: document.querySelector("#categoryForm"),
  categoryOriginalName: document.querySelector("#categoryOriginalName"),
  categoryName: document.querySelector("#categoryName"),
  categoryColor: document.querySelector("#categoryColor"),
  categoryList: document.querySelector("#categoryList"),
  newCategory: document.querySelector("#newCategory"),
  deleteCategory: document.querySelector("#deleteCategory"),
  annotationForm: document.querySelector("#annotationForm"),
  annotationId: document.querySelector("#annotationId"),
  annotationType: document.querySelector("#annotationType"),
  annotationColor: document.querySelector("#annotationColor"),
  annotationText: document.querySelector("#annotationText"),
  annotationRotation: document.querySelector("#annotationRotation"),
  annotationSize: document.querySelector("#annotationSize"),
  annotationPreset: document.querySelector("#annotationPreset"),
  annotationHint: document.querySelector("#annotationHint"),
  drawAnnotation: document.querySelector("#drawAnnotation"),
  newAnnotation: document.querySelector("#newAnnotation"),
  deleteAnnotation: document.querySelector("#deleteAnnotation"),
  mapForm: document.querySelector("#mapForm"),
  mazeMapUrl: document.querySelector("#mazeMapUrl"),
  saveMazeMap: document.querySelector("#saveMazeMap"),
  exportData: document.querySelector("#exportData"),
  importData: document.querySelector("#importData"),
  resetLiveData: document.querySelector("#resetLiveData"),
  resetDemo: document.querySelector("#resetDemo"),
  exportDialog: document.querySelector("#exportDialog"),
  exportText: document.querySelector("#exportText")
};

function makeTable(id, number, x, y, location) {
  return { id, number, x, y, location };
}

function makeStall(id, name, category, tableId, featured, instagramUrl = "") {
  return { id, name, category, tableId, featured, instagramUrl };
}

function makeAnnotation(id, type, text, x, y, w, h, color, rotation = 0, size = 1) {
  return { id, type, text, x, y, w, h, color, rotation, size };
}

function defaultFairDayId(today = new Date()) {
  const todayAtNoon = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  let closest = FAIR_DAYS[0];
  let closestDistance = Number.POSITIVE_INFINITY;
  FAIR_DAYS.forEach((day) => {
    const [year, month, date] = day.date.split("-").map(Number);
    const fairDate = new Date(year, month - 1, date, 12);
    const distance = Math.abs(fairDate.getTime() - todayAtNoon.getTime());
    if (distance < closestDistance) {
      closest = day;
      closestDistance = distance;
    }
  });
  return closest.id;
}

function fairDayMeta(dayId = state?.activeDayId) {
  return FAIR_DAYS.find((day) => day.id === dayId) || FAIR_DAYS[0];
}

function activeFairDay() {
  if (!state.fairDays?.some((day) => day.id === state.activeDayId)) {
    state.activeDayId = defaultFairDayId();
  }
  let day = state.fairDays.find((item) => item.id === state.activeDayId);
  if (!day) {
    day = { id: state.activeDayId, stalls: [] };
    state.fairDays.push(day);
  }
  if (!Array.isArray(day.stalls)) {
    day.stalls = [];
  }
  return day;
}

function activeStalls() {
  const stalls = activeFairDay().stalls;
  if (mode === "builder") return stalls;
  const assigned = new Set(state.tables.map(t => t.id));
  return stalls.filter(stall => stall.tableId && assigned.has(stall.tableId));
}

function setActiveStalls(stalls) {
  activeFairDay().stalls = normaliseStalls(stalls);
}

function allFairStalls() {
  return (state.fairDays || []).flatMap((day) => Array.isArray(day.stalls) ? day.stalls : []);
}

function loadState() {
  const fallback = {
    version: 3,
    updatedAt: DEFAULT_DATA_UPDATED_AT,
    publishedAt: DEFAULT_DATA_UPDATED_AT,
    editedAt: "",
    mazeMapUrl: DEFAULT_MAZEMAP_URL,
    categories: structuredClone(bundledMap.categories),
    tables: structuredClone(demoTables),
    activeDayId: defaultFairDayId(),
    fairDays: structuredClone(bundledMap.fairDays),
    annotations: []
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.tables && (saved?.fairDays || saved?.stalls)) return normaliseState(saved);
    const old = JSON.parse(localStorage.getItem(OLD_STORAGE_KEY));
    if (old?.rooms && old?.stalls) return migrateRoomState(old);
    return fallback;
  } catch {
    return fallback;
  }
}

async function loadPublishedData() {
  const hasLocalState = Boolean(localStorage.getItem(STORAGE_KEY));
  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) return;
    const published = await response.json();
    if (!published || !Array.isArray(published.tables) || !(Array.isArray(published.fairDays) || Array.isArray(published.stalls))) return;
    publishedDataUpdatedAt = published.publishedAt || published.updatedAt || published.lastUpdated || DEFAULT_DATA_UPDATED_AT;
    if (hasLocalState) {
      localDraft = !samePublishedMapData(state, published);
      state.publishedAt = publishedDataUpdatedAt;
      renderDaySwitcher();
      return;
    }
    state = normaliseState(published);
    state.publishedAt = publishedDataUpdatedAt;
    localDraft = false;
    applyUrlState();
    render();
    focusInitialView({ force: true });
  } catch {
    // Static file previews and offline use can safely fall back to bundled demo data.
  }
}

function migrateRoomState(old) {
  const tables = [];
  const stalls = [];
  old.rooms.forEach((room) => {
    room.tables?.forEach((table) => {
      const id = table.id || slugFrom(`${room.id}-${table.number}`);
      tables.push({
        id,
        number: table.number || `${room.prefix || "T"}-${tables.length + 1}`,
        x: table.x,
        y: table.y,
        location: room.name || ""
      });
    });
  });
  old.stalls.forEach((stall) => {
    stalls.push({
      id: stall.id,
      name: stall.name,
      category: stall.category,
      tableId: stall.tableId,
      featured: Boolean(stall.featured)
    });
  });
  return normaliseState({
    version: 1,
    mazeMapUrl: old.overviewMapUrl || DEFAULT_MAZEMAP_URL,
    categories: deriveCategories(stalls),
    tables: tables.length ? tables : structuredClone(demoTables),
    stalls: stalls.length ? stalls : structuredClone(demoStalls)
  });
}

function normaliseState(saved) {
  const fairDays = normaliseFairDays(saved);
  const activeDayId = FAIR_DAYS.some((day) => day.id === saved.activeDayId)
    ? saved.activeDayId
    : defaultFairDayId();
  const categories = normaliseCategories(saved.categories, fairDays.flatMap((day) => day.stalls));
  const dataUpdatedAt = saved.publishedAt || saved.updatedAt || saved.lastUpdated || DEFAULT_DATA_UPDATED_AT;
  return {
    version: 3,
    updatedAt: saved.updatedAt || saved.lastUpdated || dataUpdatedAt,
    publishedAt: dataUpdatedAt,
    editedAt: saved.editedAt || "",
    mazeMapUrl: normaliseMapUrl(saved.mazeMapUrl) || DEFAULT_MAZEMAP_URL,
    categories,
    tables: Array.isArray(saved.tables) ? saved.tables.map((table) => ({
      id: table.id || slugFrom(table.number || `table-${Date.now()}`),
      number: table.number || "T-00",
      x: clamp(Number(table.x) || 50, 0, 100),
      y: clamp(Number(table.y) || 50, 0, 100),
      location: table.location || ""
    })) : [],
    activeDayId,
    fairDays,
    annotations: []
  };
}

function normaliseFairDays(saved) {
  const legacyStalls = Array.isArray(saved.stalls) ? normaliseStalls(saved.stalls) : null;
  const incoming = Array.isArray(saved.fairDays) ? saved.fairDays : [];
  return FAIR_DAYS.map((meta) => {
    const found = incoming.find((day) => day?.id === meta.id);
    let stalls = found ? found.stalls : [];
    if (!found && meta.id === "refreshers" && legacyStalls) stalls = legacyStalls;
    return {
      id: meta.id,
      stalls: normaliseStalls(stalls)
    };
  });
}

function rubricProfile(value) {
  try {
    const url = new URL(value);
    if (url.origin === "https://lusu.hellorubric.com" && !url.username && !url.password) return url.href;
  } catch {}
  return "";
}

function rubricLink(stall, inPopup = false) {
  const url = rubricProfile(stall?.rubricUrl);
  if (url && inPopup) return `<a class="profile-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Rubric <span>${escapeHtml(stall.name)}</span></a>`;
  return url ? `<a class="rubric-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(stall.name)} on Rubric">Rubric ↗</a>` : "";
}

function normaliseStalls(stalls = []) {
  return Array.isArray(stalls) ? stalls.map((stall) => ({
    id: stall.id || slugFrom(stall.name || `stall-${Date.now()}`),
    name: stall.name || "Untitled stall",
    category: stall.category || "Uncategorised",
    tableId: stall.tableId || "",
    featured: Boolean(stall.featured || stall.premium),
    rubricUrl: rubricProfile(stall.rubricUrl),
    instagramUrl: normaliseInstagramUrl(stall.instagramUrl || stall.instagram || stall.instagramHandle || "")
  })) : [];
}

function normaliseInstagramUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const handle = raw.replace(/^@/, "");
  if (/^[a-z0-9._]{1,30}$/i.test(handle)) return `https://www.instagram.com/${handle}/`;
  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (!/instagram\.com$/i.test(url.hostname.replace(/^www\./i, ""))) return "";
    return url.href;
  } catch {
    return "";
  }
}

function instagramLabel(url) {
  try {
    const path = new URL(url).pathname.split("/").filter(Boolean)[0];
    return path ? `@${path}` : "Instagram";
  } catch {
    return "Instagram";
  }
}

function saveState() {
  if (mode !== "builder") return;
  state.editedAt = new Date().toISOString();
  localDraft = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function displayUpdatedAt() {
  if (publishedDataUpdatedAt) return publishedDataUpdatedAt;
  if (localDraft) return DEFAULT_DATA_UPDATED_AT;
  return state.publishedAt || state.updatedAt || state.lastUpdated || DEFAULT_DATA_UPDATED_AT;
}

function comparablePublishedMapData(source) {
  const normalised = normaliseState(source);
  return {
    version: normalised.version,
    mazeMapUrl: normalised.mazeMapUrl,
    categories: normalised.categories,
    tables: normalised.tables,
    fairDays: normalised.fairDays
  };
}

function samePublishedMapData(left, right) {
  try {
    return JSON.stringify(comparablePublishedMapData(left)) === JSON.stringify(comparablePublishedMapData(right));
  } catch {
    return false;
  }
}

function tableForStall(stall) {
  return state.tables.find((table) => table.id === stall.tableId);
}

function stallForTable(tableId) {
  return activeStalls().find((stall) => stall.tableId === tableId);
}

function normalise(value) {
  return String(value || "").trim().toLowerCase();
}

function urlParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return new URLSearchParams();
  }
}

function stallMatchesSlug(stall, slug) {
  return normalise(stall.id) === normalise(slug) || normalise(slugFrom(stall.name)) === normalise(slug);
}

function findStallByShareSlug(slug) {
  if (!slug) return null;
  return activeStalls().find((stall) => stallMatchesSlug(stall, slug));
}

function replaceShareUrl({ stall = selectedStallId, keepDay = true } = {}) {
  if (mode === "builder" || applyingUrlState || !window.history?.replaceState) return;
  const params = urlParams();
  if (keepDay) params.set("day", state.activeDayId);
  else params.delete("day");
  if (stall) params.set("stall", stall);
  else params.delete("stall");
  const query = params.toString();
  const next = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", next);
}

function applyUrlState() {
  const params = urlParams();
  const day = params.get("day");
  const stallSlug = params.get("stall");
  const validDay = FAIR_DAYS.some((item) => item.id === day);
  applyingUrlState = true;
  if (validDay) state.activeDayId = day;
  else if (mode !== "builder") state.activeDayId = defaultFairDayId();
  selectedTableId = "";
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  const stall = findStallByShareSlug(stallSlug);
  if (stall) {
    selectedStallId = stall.id;
    selectedTableId = stall.tableId;
    if (stall.tableId && zoom < NATIVE_ZOOM) zoom = NATIVE_ZOOM;
  }
  applyingUrlState = false;
}

function deriveCategories(stalls = []) {
  const names = [...new Set(stalls.map((stall) => stall.category).filter(Boolean))];
  const categories = names.map((name) => ({
    name,
    color: CATEGORY_COLORS[name] || generatedCategoryColor(name)
  }));
  if (!categories.some((category) => category.name === "Uncategorised")) {
    categories.push({ name: "Uncategorised", color: CATEGORY_COLORS.Uncategorised });
  }
  return categories.sort((a, b) => a.name.localeCompare(b.name));
}

function normaliseCategories(categories = [], stalls = []) {
  const byName = new Map();
  const hasConfiguredCategories = Array.isArray(categories) && categories.length > 0;
  if (!hasConfiguredCategories) {
    DEFAULT_CATEGORIES.forEach((category) => byName.set(category.name, { ...category }));
  }
  if (Array.isArray(categories)) {
    categories.forEach((category) => {
      const name = String(category?.name || "").trim();
      if (!name) return;
      const color = normaliseHexColor(category.color);
      const defaultColor = CATEGORY_COLORS[name];
      const legacyColor = LEGACY_CATEGORY_COLORS[name];
      byName.set(name, {
        name,
        color: color && color !== legacyColor ? color : defaultColor || color || generatedCategoryColor(name)
      });
    });
  }
  deriveCategories(Array.isArray(stalls) ? stalls : []).forEach((category) => {
    if (!byName.has(category.name)) byName.set(category.name, category);
  });
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function normaliseHexColor(value) {
  const raw = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(raw) ? raw : "";
}

function getCategories() {
  state.categories = normaliseCategories(state.categories, allFairStalls());
  return state.categories.map((category) => category.name);
}

function categoryColor(category) {
  const name = String(category || "Uncategorised").trim() || "Uncategorised";
  const configured = state.categories?.find((item) => item.name === name);
  if (configured?.color) return configured.color;
  if (CATEGORY_COLORS[name]) return CATEGORY_COLORS[name];
  return generatedCategoryColor(name);
}

function loadFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVOURITES_KEY));
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(Object.entries(saved).map(([dayId, ids]) => [
      dayId,
      Array.isArray(ids) ? [...new Set(ids.map(String))] : []
    ]));
  } catch (error) {
    return {};
  }
}

function saveFavourites() {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
}

function favouriteIds(dayId = state.activeDayId) {
  if (!Array.isArray(favourites[dayId])) favourites[dayId] = [];
  return favourites[dayId];
}

function isFavourite(stallId, dayId = state.activeDayId) {
  return favouriteIds(dayId).includes(stallId);
}

function toggleFavourite(stallId, dayId = state.activeDayId) {
  const ids = favouriteIds(dayId);
  if (ids.includes(stallId)) favourites[dayId] = ids.filter((id) => id !== stallId);
  else ids.push(stallId);
  saveFavourites();
}

function generatedCategoryColor(name) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return `hsl(${hash} 78% 48%)`;
}

function getFilteredStalls() {
  const query = normalise(els.searchInput.value);
  const category = els.categoryFilter.value || "all";
  return activeStalls().filter((stall) => {
    const table = tableForStall(stall);
    const haystack = normalise([stall.name, stall.category, table?.number, table?.location].join(" "));
    const matchesAssignment = !(mode === "builder" && unassignedFilter) || !stall.tableId;
    const matchesFavourite = !favouritesOnly || isFavourite(stall.id);
    return matchesFavourite && matchesAssignment && (!query || haystack.includes(query)) && (category === "all" || stall.category === category);
  });
}

function renderFilters() {
  const current = els.categoryFilter.value || "all";
  const categories = getCategories();
  els.categoryFilter.innerHTML = `<option value="all">All categories</option>${categories
    .map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
    .join("")}`;
  els.categoryFilter.value = categories.includes(current) ? current : "all";
  const selectedCategory = els.categoryFilter.value;
  const selectedLabel = selectedCategory === "all" ? "All categories" : selectedCategory;
  const selectedColor = selectedCategory === "all" ? "transparent" : categoryColor(selectedCategory);
  els.categoryFilter.parentElement?.style.setProperty("--category-filter-color", selectedColor);
  if (els.categoryFilterLabel) els.categoryFilterLabel.textContent = selectedLabel;
  if (els.categoryFilterButton) {
    els.categoryFilterButton.classList.toggle("has-selection", selectedCategory !== "all");
    els.categoryFilterButton.setAttribute("aria-label", `Filter by category: ${selectedLabel}`);
  }
  if (els.categoryFilterMenu) {
    const options = [{ value: "all", label: "All categories", color: "transparent" }].concat(
      categories.map((category) => ({ value: category, label: category, color: categoryColor(category) }))
    );
    els.categoryFilterMenu.innerHTML = options.map((option) => `
      <button
        type="button"
        class="category-filter-option ${option.value === selectedCategory ? "active" : ""}"
        role="option"
        aria-selected="${option.value === selectedCategory ? "true" : "false"}"
        data-category-filter-value="${escapeHtml(option.value)}">
        <span class="category-option-swatch" style="--option-color:${escapeHtml(option.color)}" aria-hidden="true"></span>
        <span>${escapeHtml(option.label)}</span>
      </button>
    `).join("");
  }
  els.categoryOptions.innerHTML = categories
    .map((category) => `<option value="${escapeHtml(category)}"></option>`)
    .join("");
}

function closeCategoryFilterMenu() {
  if (!els.categoryFilterMenu || !els.categoryFilterButton) return;
  els.categoryFilterMenu.classList.add("hidden");
  els.categoryFilterButton.setAttribute("aria-expanded", "false");
}

function toggleCategoryFilterMenu() {
  if (!els.categoryFilterMenu || !els.categoryFilterButton) return;
  const isOpen = !els.categoryFilterMenu.classList.contains("hidden");
  els.categoryFilterMenu.classList.toggle("hidden", isOpen);
  els.categoryFilterButton.setAttribute("aria-expanded", isOpen ? "false" : "true");
}

function setCategoryFilter(value) {
  els.categoryFilter.value = value;
  closeCategoryFilterMenu();
  stallPage = 1;
  openPanel = "directory";
  render();
}

function renderMap() {
  const url = normaliseMapUrl(state.mazeMapUrl) || DEFAULT_MAZEMAP_URL;
  if (els.mazeMapFrame && els.mazeMapFrame.src !== url) els.mazeMapFrame.src = url;
  if (els.mazeMapLink) els.mazeMapLink.href = url;
  if (els.mazeMapUrl) els.mazeMapUrl.value = url;
  els.mapCanvas.style.width = `${CANVAS.width * zoom}px`;
  els.mapCanvas.style.height = `${CANVAS.height * zoom}px`;
  els.mapCanvas.style.setProperty("--inverse-zoom", String(1 / zoom));
  els.zoomSurface.style.transform = `scale(${zoom})`;
  els.zoomLevel.value = `${Math.round(zoom * 100)}%`;
  els.zoomLevel.textContent = `${Math.round(zoom * 100)}%`;
  renderAnnotations();
  renderDots();
  renderInfoCard();
}

function renderDaySwitcher() {
  if (!els.daySwitcher) return;
  const current = fairDayMeta();
  if (els.dayTitle) els.dayTitle.textContent = current.label;
  if (els.dayDate) els.dayDate.textContent = current.displayDate;
  if (els.fairContextLabel) {
    els.fairContextLabel.textContent = `${mode === "builder" ? "Editing" : "Viewing"} ${current.label}`;
  }
  if (els.lastUpdated) {
    els.lastUpdated.textContent = `Updated ${formatUpdatedAt(displayUpdatedAt())}`;
  }
  if (els.versionStatus) {
    els.versionStatus.classList.toggle("hidden", !localDraft);
    els.versionStatus.textContent = localDraft ? "Local draft" : "";
    els.versionStatus.title = "This browser is showing local changes that are not in map-data.json yet.";
  }
  if (els.unassignedFilter) {
    els.unassignedFilter.classList.toggle("active", unassignedFilter);
    els.unassignedFilter.setAttribute("aria-pressed", unassignedFilter ? "true" : "false");
  }
  if (els.favouritesFilter) {
    const count = favouriteIds().filter((id) => activeStalls().some((stall) => stall.id === id)).length;
    els.favouritesFilter.classList.toggle("active", favouritesOnly);
    els.favouritesFilter.setAttribute("aria-pressed", favouritesOnly ? "true" : "false");
    els.favouritesFilter.title = favouritesOnly ? "Showing favourite stalls" : `Show favourite stalls${count ? ` (${count})` : ""}`;
    const label = els.favouritesFilter.querySelector(".button-label");
    if (label) label.textContent = count ? `Favourites ${count}` : "Favourites";
  }
  els.daySwitcher.innerHTML = '<time datetime="2027-01-12">Tuesday <strong>12 January 2027</strong></time>';
}

function setActiveDay(dayId) {
  if (!FAIR_DAYS.some((day) => day.id === dayId) || state.activeDayId === dayId) return;
  state.activeDayId = dayId;
  selectedTableId = "";
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  stallPage = 1;
  unassignedFilter = false;
  selectedTableIds.clear();
  if (mode === "builder") saveState();
  replaceShareUrl({ stall: "", keepDay: true });
  render();
  focusMapHome({ force: true });
}

function formatUpdatedAt(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "recently";
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getInitialZoom() {
  return Math.max(0.6, Math.min(NATIVE_ZOOM, els.mapViewport.clientWidth / 570, els.mapViewport.clientHeight / 430));
}

function getStallHomePoint() {
  return { x: 49.3, y: 53.9 };
}

function focusMapHome({ force = false } = {}) {
  if (!force && initialMapFocusDone) return;
  initialMapFocusDone = true;
  zoom = getInitialZoom();
  renderMap();

  const home = getStallHomePoint();
  requestAnimationFrame(() => {
    const left = (home.x / 100) * CANVAS.width * zoom - els.mapViewport.clientWidth / 2;
    const top = (home.y / 100) * CANVAS.height * zoom - els.mapViewport.clientHeight / 2;
    els.mapViewport.scrollTo({
      left: Math.max(0, left),
      top: Math.max(0, top),
      behavior: "auto"
    });
  });
}

function focusInitialView({ force = false } = {}) {
  const stall = selectedStallId ? activeStalls().find((item) => item.id === selectedStallId) : null;
  const table = stall ? tableForStall(stall) : selectedTableId ? state.tables.find((item) => item.id === selectedTableId) : null;
  if (table) {
    initialMapFocusDone = true;
    renderMap();
    scrollTableIntoView(table);
    return;
  }
  focusMapHome({ force });
}

function renderAnnotations() {
  if (!els.annotationLayer) return;
  els.annotationLayer.innerHTML = "";
  selectedAnnotationId = "";
  annotationDrawMode = false;
  annotationDragStart = null;
}

function renderDots() {
  const filteredIds = new Set(getFilteredStalls().map((stall) => stall.id));
  const hasSearch = normalise(els.searchInput.value) || (els.categoryFilter.value && els.categoryFilter.value !== "all") || (mode === "builder" && unassignedFilter);
  const visibleTables = mode === "builder"
    ? state.tables
    : state.tables.filter((table) => Boolean(stallForTable(table.id)));
  els.tableLayer.innerHTML = visibleTables.map((table) => {
    const stall = stallForTable(table.id);
    const isMatch = mode === "builder" && unassignedFilter
      ? !stall
      : !hasSearch || (stall && filteredIds.has(stall.id));
    const isMultiSelected = selectedTableIds.has(table.id);
    const isActive = table.id === selectedTableId || stall?.id === selectedStallId || isMultiSelected;
    const title = stall ? `${table.number}: ${stall.name}` : `${table.number}: empty table`;
    return `<button
      class="table-dot ${isActive ? "active" : ""} ${isMultiSelected ? "multi-selected" : ""} ${isMatch ? "" : "muted"} ${stall?.featured ? "featured" : ""}"
      type="button"
      data-table-id="${escapeHtml(table.id)}"
      style="left:${table.x}%;top:${table.y}%;--pin:${escapeHtml(stall ? categoryColor(stall.category) : "#5b6170")}"
      aria-label="${escapeHtml(title)}"></button>`;
  }).join("");
}

function renderInfoCard() {
  const previewTableId = mode === "builder" && hoverPreviewTableId && hoverPreviewTableId !== selectedTableId
    ? hoverPreviewTableId
    : "";
  const tableId = hoverTableId || previewTableId || selectedTableId || hoverPreviewTableId;
  const table = state.tables.find((item) => item.id === tableId);
  if (!table && mode === "builder" && selectedAnnotationId) {
    renderAnnotationInfoCard();
    return;
  }
  if (!table) {
    els.stallInfoCard.classList.add("hidden");
    els.stallInfoCard.classList.remove("preview-only");
    els.stallInfoCard.innerHTML = "";
    return;
  }

  const stall = stallForTable(table.id);
  if (!stall && mode !== "builder") {
    els.stallInfoCard.classList.add("hidden");
    els.stallInfoCard.classList.remove("preview-only");
    els.stallInfoCard.innerHTML = "";
    return;
  }

  const isRightSide = table.x > 72;
  const isLow = table.y > 72;
  els.stallInfoCard.style.left = `${table.x}%`;
  els.stallInfoCard.style.top = `${table.y}%`;
  els.stallInfoCard.classList.toggle("align-left", isRightSide);
  els.stallInfoCard.classList.toggle("align-top", isLow);
  els.stallInfoCard.classList.remove("hidden");
  els.stallInfoCard.style.marginLeft = "";
  els.stallInfoCard.style.marginTop = "";
  const hoverOnly = hoverTableId === table.id && hoverTableId !== selectedTableId;
  const builderPreviewOnly = mode === "builder" && hoverPreviewTableId === table.id && hoverPreviewTableId !== selectedTableId;
  const previewOnly = hoverOnly || builderPreviewOnly;
  els.stallInfoCard.classList.toggle("preview-only", previewOnly);
  const builderTools = mode === "builder" && !previewOnly ? renderTablePopupTools(table, stall) : "";
  const closeButton = !previewOnly ? `<button class="info-close" type="button" data-info-close aria-label="Close selected stall">×</button>` : "";
  const favouriteButton = stall && !previewOnly ? renderFavouriteButton(stall, "info") : "";
  const featuredBadge = stall?.featured ? `<span class="info-featured">Featured stall</span>` : "";
  const instagramLink = stall?.instagramUrl && !previewOnly
    ? `<a class="profile-link" href="${escapeHtml(stall.instagramUrl)}" target="_blank" rel="noopener">Instagram <span>${escapeHtml(instagramLabel(stall.instagramUrl))}</span></a>`
    : "";
  const instagramPreviewIcon = stall?.instagramUrl && previewOnly
    ? `<span class="instagram-preview-icon" aria-label="Instagram attached" title="Instagram attached"></span>`
    : "";
  els.stallInfoCard.innerHTML = stall ? `
    <div class="info-heading stall-top">
      <span class="info-table">${escapeHtml(table.number)}</span>
      ${!previewOnly ? `<div class="stall-actions">${favouriteButton}${closeButton}</div>` : ""}
    </div>
    <div class="info-category">${escapeHtml(stall.category || "Uncategorised")}</div>
    ${featuredBadge}
    <h3><span>${escapeHtml(stall.name)}</span>${instagramPreviewIcon}</h3>
    <p>${escapeHtml(table.location || "ReFreshers")}</p>
    ${!previewOnly ? rubricLink(stall, true) : ""}
    ${instagramLink}
    ${builderTools}
  ` : `
    ${closeButton}
    <div class="info-heading">
      <span class="info-table">${escapeHtml(table.number)}</span>
      <span class="info-category">Empty</span>
    </div>
    <h3>Unassigned table</h3>
    <p>${escapeHtml(table.location || "No location note yet")}</p>
    ${builderTools}
  `;
  clampInfoCardToViewport();
}

function renderMultiSelectBar() {
  if (!els.multiSelectBar) return;
  const visible = mode === "builder";
  const count = selectedTableIds.size;
  els.multiSelectBar.classList.toggle("hidden", !visible);
  els.multiSelectBar.classList.toggle("active", multiSelectMode);
  if (els.toggleMultiSelect) {
    els.toggleMultiSelect.classList.toggle("active", multiSelectMode);
    els.toggleMultiSelect.setAttribute("aria-pressed", multiSelectMode ? "true" : "false");
    els.toggleMultiSelect.textContent = multiSelectMode ? "Selecting tables" : "Multi-select";
  }
  if (els.multiSelectCount) els.multiSelectCount.textContent = `${count} selected`;
  if (els.clearMultiSelect) els.clearMultiSelect.disabled = count === 0;
  if (els.deleteMultiSelect) els.deleteMultiSelect.disabled = count === 0;
}

function renderAnnotationInfoCard() {
  const annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  if (!annotation) {
    els.stallInfoCard.classList.add("hidden");
    els.stallInfoCard.classList.remove("preview-only");
    els.stallInfoCard.innerHTML = "";
    return;
  }

  const anchor = annotationAnchor(annotation);
  els.stallInfoCard.style.left = `${anchor.x}%`;
  els.stallInfoCard.style.top = `${anchor.y}%`;
  els.stallInfoCard.classList.toggle("align-left", anchor.x > 72);
  els.stallInfoCard.classList.toggle("align-top", anchor.y > 72);
  els.stallInfoCard.classList.remove("hidden");
  els.stallInfoCard.classList.remove("preview-only");
  els.stallInfoCard.style.marginLeft = "";
  els.stallInfoCard.style.marginTop = "";
  els.stallInfoCard.innerHTML = `
    <button class="info-close" type="button" data-info-close aria-label="Close selected guide">×</button>
    <div class="info-heading">
      <span class="info-table">${escapeHtml(annotationLabel(annotation.type))}</span>
      <span class="info-category">Guide</span>
    </div>
    <h3>${escapeHtml(annotation.text || annotationLabel(annotation.type))}</h3>
    <div class="builder-popover-tools" data-popup-annotation-id="${escapeHtml(annotation.id)}">
      <div class="popup-field-grid">
        <label class="popup-search">
          Type
          <select data-popup-annotation-type>
            ${["room", "arrow", "label", "facility"].map((type) => `<option value="${type}" ${annotation.type === type ? "selected" : ""}>${escapeHtml(annotationLabel(type))}</option>`).join("")}
          </select>
        </label>
        <label class="popup-search">
          Colour
          <input data-popup-annotation-color type="color" value="${escapeHtml(annotation.color || "#d777ca")}">
        </label>
      </div>
      <label class="popup-search">
        Text
        <input data-popup-annotation-text value="${escapeHtml(annotation.text || "")}" placeholder="Great Hall, Fair Exit, Toilets">
      </label>
      <div class="popup-field-grid">
        <label class="popup-search">
          Angle
          <input data-popup-annotation-rotation type="number" min="-180" max="180" step="1" value="${escapeHtml(annotation.rotation || 0)}">
        </label>
        <label class="popup-search">
          Size
          <input data-popup-annotation-size type="number" min="0.5" max="2" step="0.1" value="${escapeHtml(annotation.size || 1)}">
        </label>
      </div>
      <div class="builder-popover-actions">
        <button class="mini-action" type="button" data-popup-action="save-annotation">Save guide</button>
        <button class="mini-action danger" type="button" data-popup-action="delete-annotation">Delete</button>
      </div>
    </div>
  `;
  clampInfoCardToViewport();
}

function clampInfoCardToViewport() {
  requestAnimationFrame(() => {
    if (!els.stallInfoCard || els.stallInfoCard.classList.contains("hidden")) return;
    els.stallInfoCard.style.marginLeft = "";
    els.stallInfoCard.style.marginTop = "";

    const card = els.stallInfoCard.getBoundingClientRect();
    const viewport = els.mapViewport.getBoundingClientRect();
    const padding = 10;
    let dx = 0;
    let dy = 0;

    if (card.left < viewport.left + padding) dx = viewport.left + padding - card.left;
    else if (card.right > viewport.right - padding) dx = viewport.right - padding - card.right;

    if (card.top < viewport.top + padding) dy = viewport.top + padding - card.top;
    else if (card.bottom > viewport.bottom - padding) dy = viewport.bottom - padding - card.bottom;

    if (dx) els.stallInfoCard.style.marginLeft = `${dx / zoom}px`;
    if (dy) els.stallInfoCard.style.marginTop = `${dy / zoom}px`;
  });
}

function annotationAnchor(annotation) {
  if (annotation.type === "room") {
    return {
      x: clamp(annotation.x + annotation.w / 2, 0, 100),
      y: clamp(annotation.y + annotation.h / 2, 0, 100)
    };
  }
  if (annotation.type === "arrow") {
    return {
      x: clamp(annotation.x + annotation.w, 0, 100),
      y: clamp(annotation.y + annotation.h, 0, 100)
    };
  }
  return { x: annotation.x, y: annotation.y };
}

function annotationLabel(type) {
  return {
    room: "Room box",
    arrow: "Flow arrow",
    label: "Label/sign",
    facility: "Facility"
  }[type] || "Guide";
}

function renderTablePopupTools(table, stall) {
  const options = getAssignableStalls(table.id, "").slice(0, 8);
  return `
    <div class="builder-popover-tools table-assignment-tools" data-popup-table-id="${escapeHtml(table.id)}">
      <div class="builder-popover-actions table-actions">
        <button class="mini-action danger" type="button" data-popup-action="delete-table">Delete table</button>
      </div>
      ${stall ? `
        <div class="assigned-stall-summary">
          <span class="swatch" style="--pin:${escapeHtml(categoryColor(stall.category))}"></span>
          <span>
            <strong>${escapeHtml(stall.name)}</strong>
            <small>${escapeHtml(stall.category || "Uncategorised")}</small>
          </span>
        </div>
        <button class="mini-action" type="button" data-popup-action="unassign-stall">Unassign stall</button>
      ` : `<p class="hint">No stall is assigned to this table.</p>`}
      <label class="popup-search">
        ${stall ? "Replace with" : "Assign stall"}
        <input data-popup-search type="search" placeholder="Search existing stalls" autocomplete="off">
      </label>
      <div class="popup-assign-list">
        ${options.length ? options.map((item) => renderPopupStallOption(item, table.id)).join("") : `<p class="hint">No stalls found for this fair day.</p>`}
      </div>
    </div>
  `;
}

function renderPopupStallOption(stall, tableId) {
  const current = stall.tableId === tableId;
  const assignedTable = !current && stall.tableId ? state.tables.find((table) => table.id === stall.tableId) : null;
  return `<button class="popup-stall-option ${current ? "active" : ""}" type="button" data-popup-stall-id="${escapeHtml(stall.id)}">
    <span class="swatch" style="--pin:${escapeHtml(categoryColor(stall.category))}"></span>
    <span>${escapeHtml(stall.name)}</span>
    <small>${escapeHtml(assignedTable ? `${stall.category || "Uncategorised"} · currently ${assignedTable.number}` : stall.category || "Uncategorised")}</small>
  </button>`;
}

function getAssignableStalls(tableId, query) {
  const needle = normalise(query);
  return activeStalls()
    .filter((stall) => !needle || normalise([stall.name, stall.category].join(" ")).includes(needle))
    .sort((a, b) => {
      const aCurrent = a.tableId === tableId ? 0 : 1;
      const bCurrent = b.tableId === tableId ? 0 : 1;
      if (aCurrent !== bCurrent) return aCurrent - bCurrent;
      const aUnassigned = a.tableId ? 1 : 0;
      const bUnassigned = b.tableId ? 1 : 0;
      if (aUnassigned !== bUnassigned) return aUnassigned - bUnassigned;
      return a.name.localeCompare(b.name);
    });
}

function saveTableFromPopup(tools) {
  const table = state.tables.find((item) => item.id === tools.dataset.popupTableId);
  if (!table) return;
  table.number = tools.querySelector("[data-popup-table-number]")?.value.trim() || table.number || "T-00";
  table.location = tools.querySelector("[data-popup-table-location]")?.value.trim() || "";
  saveState();
  render();
}

function saveStallFromPopup(tools) {
  const tableId = tools.dataset.popupTableId;
  const table = state.tables.find((item) => item.id === tableId);
  if (!table) return;
  const existing = stallForTable(tableId);
  const name = tools.querySelector("[data-popup-stall-name]")?.value.trim() || "Untitled stall";
  const category = tools.querySelector("[data-popup-stall-category]")?.value || "Uncategorised";
  ensureCategory(category);
  if (existing) {
    existing.name = name;
    existing.category = category;
    selectedStallId = existing.id;
  } else {
    const id = uniqueId(slugFrom(name || "stall"), activeStalls());
    activeStalls().push(makeStall(id, name, category, tableId, false));
    selectedStallId = id;
  }
  selectedTableId = tableId;
  saveState();
  render();
}

function deleteStallFromPopup(tableId) {
  const stall = stallForTable(tableId);
  if (!stall) return;
  if (!window.confirm(`Delete ${stall.name}?`)) return;
  setActiveStalls(activeStalls().filter((item) => item.id !== stall.id));
  selectedStallId = "";
  selectedTableId = tableId;
  saveState();
  render();
}

function saveAnnotationFromPopup(tools) {
  const annotation = state.annotations.find((item) => item.id === tools.dataset.popupAnnotationId);
  if (!annotation) return;
  annotation.type = tools.querySelector("[data-popup-annotation-type]")?.value || annotation.type;
  annotation.text = tools.querySelector("[data-popup-annotation-text]")?.value.trim() || "";
  annotation.color = tools.querySelector("[data-popup-annotation-color]")?.value || annotation.color || "#d777ca";
  annotation.rotation = clamp(Number(tools.querySelector("[data-popup-annotation-rotation]")?.value) || 0, -180, 180);
  annotation.size = clamp(Number(tools.querySelector("[data-popup-annotation-size]")?.value) || 1, 0.5, 2);
  selectedAnnotationId = annotation.id;
  selectedTableId = "";
  selectedStallId = "";
  saveState();
  render();
}

function deleteAnnotationFromPopup(annotationId) {
  const annotation = state.annotations.find((item) => item.id === annotationId);
  if (!annotation) return;
  if (!window.confirm(`Delete ${annotation.text || annotationLabel(annotation.type)}?`)) return;
  state.annotations = state.annotations.filter((item) => item.id !== annotation.id);
  selectedAnnotationId = "";
  saveState();
  render();
}

function renderList() {
  const filtered = getFilteredStalls()
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name));
  const totalPages = Math.max(1, Math.ceil(filtered.length / STALLS_PER_PAGE));
  stallPage = clamp(stallPage, 1, totalPages);
  const start = (stallPage - 1) * STALLS_PER_PAGE;
  const pageItems = filtered.slice(start, start + STALLS_PER_PAGE);
  els.resultCount.textContent = String(filtered.length);
  els.stallPageStatus.textContent = filtered.length
    ? `${start + 1}-${start + pageItems.length} of ${filtered.length}`
    : "0 of 0";
  els.prevStallPage.disabled = stallPage <= 1;
  els.nextStallPage.disabled = stallPage >= totalPages;
  if (!filtered.length) {
    const current = fairDayMeta();
    const reason = mode === "builder" && unassignedFilter
      ? `No unassigned stalls match. Empty table dots are highlighted on the map.`
      : favouritesOnly
        ? `No favourite stalls match this search for ${current.label}. Clear filters or turn off favourites.`
        : `No stalls match this search for ${current.label}. Clear filters.`;
    els.stallList.innerHTML = `
      <div class="empty-state">
        <strong>No results</strong>
        <p>${escapeHtml(reason)}</p>
        <button type="button" data-empty-action="clear">Clear filters</button>
      </div>`;
    return;
  }
  els.stallList.innerHTML = pageItems.map((stall) => {
    const table = tableForStall(stall);
    const favouriteButton = renderFavouriteButton(stall, "list");
    return `<article class="stall-card ${stall.id === selectedStallId ? "active" : ""} ${stall.featured ? "featured" : ""}">
      <button class="stall-card-main" type="button" data-stall-id="${escapeHtml(stall.id)}">
        <span class="stall-code-stack">
          <span class="stall-code">${escapeHtml(table?.number || "No table")}</span>
          ${stall.featured ? `<span class="stall-featured-badge">Featured</span>` : ""}
        </span>
        <span class="stall-summary">
          <span class="stall-title">${escapeHtml(stall.name)}</span>
          <span class="stall-meta">${escapeHtml(table?.location || "Unplaced")}</span>
          <span class="stall-category"><span class="swatch" style="--pin:${escapeHtml(categoryColor(stall.category))}"></span>${escapeHtml(stall.category || "Uncategorised")}</span>
        </span>
      </button>
      <div class="stall-actions">
        ${favouriteButton}
        ${rubricLink(stall)}
        <button class="stall-map-action" type="button" data-stall-map-id="${escapeHtml(stall.id)}" ${table ? "" : "disabled"}>Find</button>
      </div>
    </article>`;
  }).join("");
}

function renderFavouriteButton(stall, variant = "list") {
  const active = isFavourite(stall.id);
  const label = active ? `Remove ${stall.name} from favourites` : `Add ${stall.name} to favourites`;
  return `<button class="favourite-button ${active ? "active" : ""} ${variant === "info" ? "info-favourite" : ""}" type="button" data-favourite-stall-id="${escapeHtml(stall.id)}" aria-pressed="${active ? "true" : "false"}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">★</button>`;
}

function renderTableForm() {
  const table = state.tables.find((item) => item.id === selectedTableId);
  const placing = singleTablePlacementMode && !table;
  els.tableForm.classList.toggle("hidden", mode !== "builder" || (!table && !placing));
  els.deleteTable.disabled = !table;
  if (els.placeSingleTable) {
    els.placeSingleTable.classList.toggle("hidden", !placing);
    els.placeSingleTable.textContent = placing ? "Click map to place" : "Save table";
  }
  if (!table) {
    els.tableId.value = "";
    els.tableHint.textContent = placing
      ? "Set the table number and location, then click the map where it should go."
      : "Add a table, then click the map overlay to place it.";
    return;
  }
  els.tableId.value = table.id;
  els.tableNumber.value = table.number || "";
  els.tableLocation.value = table.location || "";
  els.tableHint.textContent = mode === "builder"
    ? "Click or drag the selected table dot to move it on the map overlay."
    : "";
}

function nextAvailableTableNumber(prefix = "T") {
  const existing = new Set(state.tables.map((table) => normalise(table.number)));
  let index = state.tables.length + 1;
  let number = `${prefix}-${String(index).padStart(2, "0")}`;
  while (existing.has(normalise(number))) {
    index += 1;
    number = `${prefix}-${String(index).padStart(2, "0")}`;
  }
  return number;
}

function tableNumberExists(number, exceptId = "") {
  const needle = normalise(number);
  return Boolean(needle && state.tables.some((table) => table.id !== exceptId && normalise(table.number) === needle));
}

function generatedBulkTableNumbers() {
  const prefix = String(els.bulkTablePrefix?.value || "T").trim() || "T";
  const count = clamp(Math.round(Number(els.bulkTableCount?.value) || 1), 1, 100);
  const start = Math.max(1, Math.round(Number(els.bulkTableStart?.value) || 1));
  return Array.from({ length: count }, (_, index) => `${prefix}-${String(start + index).padStart(2, "0")}`);
}

function duplicateTableNumbers(numbers) {
  const existing = new Set(state.tables.map((table) => normalise(table.number)));
  const seen = new Set();
  return numbers.filter((number) => {
    const key = normalise(number);
    const duplicate = existing.has(key) || seen.has(key);
    seen.add(key);
    return duplicate;
  });
}

function renderTableOptions() {
  els.stallTable.innerHTML = state.tables.map((table) => {
    const assigned = activeStalls().find((stall) => stall.tableId === table.id && stall.id !== selectedStallId);
    const suffix = assigned ? ` - ${assigned.name}` : "";
    return `<option value="${escapeHtml(table.id)}">${escapeHtml(table.number + suffix)}</option>`;
  }).join("");
}

function renderStallForm() {
  renderTableOptions();
  const stall = activeStalls().find((item) => item.id === selectedStallId);
  els.deleteStall.disabled = !stall;
  if (!stall) {
    els.stallId.value = "";
    els.editStatus.textContent = selectedTableId ? "Adding a stall to the selected table" : "Adding a new stall";
    if (selectedTableId) els.stallTable.value = selectedTableId;
    return;
  }
  selectedTableId = stall.tableId;
  els.stallId.value = stall.id;
  els.stallName.value = stall.name || "";
  els.stallCategory.value = stall.category || "";
  els.stallTable.value = stall.tableId || "";
  els.stallFeatured.value = String(Boolean(stall.featured));
  els.editStatus.textContent = `Editing ${stall.name}`;
}

function renderBuilderStallManager() {
  if (!els.builderStallList) return;
  const query = normalise(els.builderStallSearch?.value);
  const stalls = activeStalls()
    .filter((stall) => {
      const table = tableForStall(stall);
      const haystack = normalise([stall.name, stall.category, table?.number, table?.location].join(" "));
      return !query || haystack.includes(query);
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  els.builderStallList.innerHTML = stalls.length ? stalls.map((stall) => {
    const table = tableForStall(stall);
    return `<button class="builder-stall-row ${stall.id === selectedStallId ? "active" : ""}" type="button" data-builder-stall-id="${escapeHtml(stall.id)}">
      <span class="swatch" style="--pin:${escapeHtml(categoryColor(stall.category))}"></span>
      <span>
        <strong><span>${escapeHtml(stall.name)}</span>${stall.featured ? ` <em class="row-badge">Featured</em>` : ""}</strong>
        <small>${escapeHtml(stall.category || "Uncategorised")} · ${escapeHtml(table?.number || "Unassigned")}</small>
      </span>
    </button>`;
  }).join("") : `<p class="hint">No stalls match that search.</p>`;

  renderBuilderStallForm();
}

function renderBuilderStallForm() {
  if (!els.builderStallForm) return;
  const stall = activeStalls().find((item) => item.id === selectedStallId);
  const assignedTableIds = new Set(activeStalls().filter((item) => item.id !== selectedStallId).map((item) => item.tableId).filter(Boolean));
  els.builderStallTable.innerHTML = `<option value="">Unassigned</option>${state.tables.map((table) => {
    const unavailable = assignedTableIds.has(table.id);
    const label = `${table.number}${unavailable ? " - already assigned" : ""}`;
    return `<option value="${escapeHtml(table.id)}" ${unavailable ? "disabled" : ""}>${escapeHtml(label)}</option>`;
  }).join("")}`;
  els.deleteBuilderStall.disabled = !stall;

  if (!stall) {
    els.builderStallId.value = "";
    els.builderStallName.value = "";
    els.builderStallCategory.value = getCategories()[0] || "Uncategorised";
    els.builderStallTable.value = "";
    if (els.rubric) els.rubric.value = "";
    if (els.builderStallInstagram) els.builderStallInstagram.value = "";
    if (els.builderStallFeatured) els.builderStallFeatured.checked = false;
    return;
  }

  els.builderStallId.value = stall.id;
  els.builderStallName.value = stall.name || "";
  els.builderStallCategory.value = stall.category || "Uncategorised";
  els.builderStallTable.value = stall.tableId || "";
  if (els.rubric) els.rubric.value = stall.rubricUrl || "";
  if (els.builderStallInstagram) els.builderStallInstagram.value = stall.instagramUrl || "";
  if (els.builderStallFeatured) els.builderStallFeatured.checked = Boolean(stall.featured);
}

function saveBuilderStall(event) {
  event.preventDefault();
  const name = els.builderStallName.value.trim() || "Untitled stall";
  const category = els.builderStallCategory.value.trim() || "Uncategorised";
  const tableId = els.builderStallTable.value || "";
  const rubricUrl = rubricProfile(els.rubric?.value);
  if (els.rubric?.value.trim() && !rubricUrl) return window.alert("Use a https://lusu.hellorubric.com/ profile link.");
  const instagramUrl = normaliseInstagramUrl(els.builderStallInstagram?.value || "");
  const featured = Boolean(els.builderStallFeatured?.checked);
  ensureCategory(category);
  const id = els.builderStallId.value || uniqueId(slugFrom(name || "stall"), activeStalls());
  const existing = activeStalls().find((stall) => stall.id === id);
  const alreadyAssigned = tableId ? activeStalls().find((stall) => stall.tableId === tableId && stall.id !== id) : null;
  if (alreadyAssigned) alreadyAssigned.tableId = "";
  if (existing) {
    existing.name = name;
    existing.category = category;
    existing.tableId = tableId;
    existing.rubricUrl = rubricUrl;
    existing.instagramUrl = instagramUrl;
    existing.featured = featured;
  } else {
    activeStalls().push({...makeStall(id, name, category, tableId, featured, instagramUrl), rubricUrl});
  }
  selectedStallId = id;
  selectedTableId = tableId;
  selectedAnnotationId = "";
  saveState();
  render();
}

function beginNewBuilderStall() {
  selectedStallId = "";
  selectedTableId = "";
  selectedAnnotationId = "";
  render();
  els.builderStallName?.focus();
}

function deleteBuilderStall() {
  const stall = activeStalls().find((item) => item.id === selectedStallId);
  if (!stall) return;
  if (!window.confirm(`Delete ${stall.name}?`)) return;
  setActiveStalls(activeStalls().filter((item) => item.id !== stall.id));
  selectedStallId = "";
  selectedTableId = "";
  saveState();
  render();
}

function bulkCreateStalls(event) {
  event.preventDefault();
  const lines = String(els.bulkStallCreateText?.value || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) return;

  const occupiedTables = new Set(activeStalls().map((stall) => stall.tableId).filter(Boolean));
  const additions = [];

  lines.forEach((line, index) => {
    const [namePart, categoryPart, tablePart] = line.split(/\t|,/).map((part) => part.trim());
    const name = namePart || `Stall ${activeStalls().length + additions.length + 1}`;
    const category = categoryPart || "Uncategorised";
    const tableCode = normalise(tablePart || "");
    const table = tableCode
      ? state.tables.find((item) => normalise(item.number) === tableCode)
      : null;
    const tableId = table && !occupiedTables.has(table.id) ? table.id : "";
    if (tableId) occupiedTables.add(tableId);
    ensureCategory(category);
    additions.push(makeStall(
      uniqueId(slugFrom(name || `stall-${index + 1}`), [...activeStalls(), ...additions]),
      name,
      category,
      tableId,
      false
    ));
  });

  activeStalls().push(...additions);
  selectedStallId = additions[0]?.id || selectedStallId;
  selectedTableId = additions[0]?.tableId || "";
  if (els.bulkStallCreateText) els.bulkStallCreateText.value = "";
  saveState();
  render();
}

function renderCategoryForm() {
  if (!els.categoryForm) return;
  state.categories = normaliseCategories(state.categories, allFairStalls());
  if (!selectedCategoryName && !categoryDraftMode && state.categories.length) {
    selectedCategoryName = state.categories[0].name;
  }
  const category = state.categories.find((item) => item.name === selectedCategoryName);
  els.deleteCategory.disabled = !category || allFairStalls().some((stall) => stall.category === category.name);
  els.categoryList.innerHTML = state.categories.map((item) => `
    <button class="category-chip ${item.name === selectedCategoryName ? "active" : ""}" type="button" data-category-name="${escapeHtml(item.name)}">
      <span class="swatch" style="--pin:${escapeHtml(item.color)}"></span>
      <span>${escapeHtml(item.name)}</span>
    </button>
  `).join("");

  if (!category) {
    els.categoryOriginalName.value = "";
    els.categoryName.value = "";
    els.categoryColor.value = "#d777ca";
    return;
  }

  categoryDraftMode = false;
  els.categoryOriginalName.value = category.name;
  els.categoryName.value = category.name;
  els.categoryColor.value = category.color;
}

function renderBulkTableTools() {
  if (!els.bulkTableForm) return;
  const duplicates = duplicateTableNumbers(generatedBulkTableNumbers());
  els.bulkTableForm.classList.toggle("armed", bulkTablePlacementMode);
  if (els.placeBulkTables) {
    els.placeBulkTables.disabled = duplicates.length > 0;
    els.placeBulkTables.textContent = bulkTablePlacementMode ? "Click map to place" : "Place table run";
  }
  if (els.bulkTableHint) {
    els.bulkTableHint.textContent = duplicates.length
      ? `Already exists: ${[...new Set(duplicates)].join(", ")}`
      : bulkTablePlacementMode
        ? "Placement armed. Click the map where the first table should go."
        : "Set the details, then use Place table run and click the map.";
  }
}

function renderAnnotationForm() {
  if (!els.annotationForm) return;
  const annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  els.deleteAnnotation.disabled = !annotation;
  els.annotationHint.textContent = annotationDrawMode
    ? "Draw/place mode is active. Drag for boxes/arrows; click for labels/facilities."
    : "Choose a type, then use Draw/place to add it on the map.";

  if (!annotation) {
    els.annotationId.value = "";
    return;
  }

  els.annotationId.value = annotation.id;
  els.annotationType.value = annotation.type;
  els.annotationColor.value = annotation.color || "#d777ca";
  els.annotationText.value = annotation.text || "";
  els.annotationRotation.value = annotation.rotation || 0;
  els.annotationSize.value = annotation.size || 1;
  els.annotationPreset.value = "";
}

function render() {
  renderDaySwitcher();
  renderFilters();
  renderMap();
  renderList();
  renderTableForm();
  renderStallForm();
  renderBuilderStallManager();
  renderCategoryForm();
  renderBulkTableTools();
  renderAnnotationForm();
  renderPanels();
  renderMultiSelectBar();
}

function setMode(nextMode) {
  mode = nextMode;
  els.modeButtons.forEach((button) => {
    if (button.dataset.mode) button.classList.toggle("active", button.dataset.mode === mode);
  });
  els.builderPanel.classList.toggle("hidden", mode !== "builder");
  els.openBuilderTools.classList.toggle("hidden", mode !== "builder");
  els.unassignedFilter?.classList.toggle("hidden", mode !== "builder");
  if (mode !== "builder") {
    unassignedFilter = false;
    multiSelectMode = false;
    selectedTableIds.clear();
  }
  if (mode !== "builder" && openPanel === "builder") openPanel = "";
  render();
}

function renderPanels() {
  els.sidePanel.classList.toggle("open", Boolean(openPanel));
  els.sidePanel.classList.toggle("show-directory", openPanel === "directory");
  els.sidePanel.classList.toggle("show-builder", openPanel === "builder");
}

function showPanel(panel) {
  openPanel = openPanel === panel ? "" : panel;
  if (panel === "builder" && mode !== "builder") openPanel = "";
  renderPanels();
}

function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function toggleTableMultiSelection(tableId) {
  if (!state.tables.some((table) => table.id === tableId)) return;
  if (selectedTableIds.has(tableId)) selectedTableIds.delete(tableId);
  else selectedTableIds.add(tableId);
  selectedTableId = tableId;
  const stall = stallForTable(tableId);
  selectedStallId = stall?.id || "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  render();
}

function clearMultiSelection() {
  selectedTableIds.clear();
  multiSelectMode = false;
  clearSelection({ clearMulti: true });
}

function deleteSelectedTables() {
  if (!selectedTableIds.size) return;
  const selectedNumbers = state.tables
    .filter((table) => selectedTableIds.has(table.id))
    .map((table) => table.number);
  if (!selectedNumbers.length) return;
  if (!window.confirm(`Delete ${selectedNumbers.length} selected tables? Stalls assigned to them will become unassigned.`)) return;
  const deleting = new Set(selectedTableIds);
  state.tables = state.tables.filter((table) => !deleting.has(table.id));
  state.fairDays.forEach((day) => {
    day.stalls.forEach((stall) => {
      if (deleting.has(stall.tableId)) stall.tableId = "";
    });
  });
  selectedTableIds.clear();
  selectedTableId = "";
  selectedStallId = "";
  selectedAnnotationId = "";
  saveState();
  render();
}

function selectTable(tableId, scroll = false) {
  const table = state.tables.find((item) => item.id === tableId);
  if (!table) return;
  selectedTableId = table.id;
  const stall = stallForTable(table.id);
  selectedStallId = stall?.id || "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  if (stall) replaceShareUrl({ stall: stall.id, keepDay: true });
  else replaceShareUrl({ stall: "", keepDay: true });
  render();
  if (scroll) scrollTableIntoView(table);
}

function selectStall(stallId) {
  const stall = activeStalls().find((item) => item.id === stallId);
  if (!stall) return;
  selectedStallId = stall.id;
  selectedTableId = stall.tableId;
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  if (stall.tableId && zoom < NATIVE_ZOOM) zoom = NATIVE_ZOOM;
  replaceShareUrl({ stall: stall.id, keepDay: true });
  render();
  const table = tableForStall(stall);
  if (table) scrollTableIntoView(table);
}

function clearSelection({ clearMulti = false } = {}) {
  selectedTableId = "";
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  singleTablePlacementMode = false;
  annotationDrawMode = false;
  hoverPreviewTableId = "";
  if (clearMulti) selectedTableIds.clear();
  replaceShareUrl({ stall: "", keepDay: true });
  render();
}

function scrollTableIntoView(table) {
  requestAnimationFrame(() => {
    const left = (table.x / 100) * CANVAS.width * zoom - els.mapViewport.clientWidth / 2;
    const top = (table.y / 100) * CANVAS.height * zoom - els.mapViewport.clientHeight / 2;
    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    els.mapViewport.scrollTo({ left, top, behavior: mobile ? "auto" : "smooth" });
    requestAnimationFrame(clampInfoCardToViewport);
    if (!mobile) setTimeout(clampInfoCardToViewport, 260);
  });
}

function saveTable(event) {
  event.preventDefault();
  if (singleTablePlacementMode) {
    armSingleTablePlacement(event);
    return;
  }
  const id = els.tableId.value || uniqueId(slugFrom(els.tableNumber.value || "table"), state.tables);
  const existing = state.tables.find((table) => table.id === id);
  const number = els.tableNumber.value.trim() || "T-00";
  if (tableNumberExists(number, id)) {
    window.alert(`Table ${number} already exists. Choose a different table number.`);
    return;
  }
  const next = {
    id,
    number,
    location: els.tableLocation.value.trim(),
    x: existing?.x ?? 50,
    y: existing?.y ?? 50
  };
  if (existing) Object.assign(existing, next);
  else state.tables.push(next);
  selectedTableId = id;
  saveState();
  render();
}

function beginNewTable() {
  singleTablePlacementMode = true;
  bulkTablePlacementMode = false;
  annotationDrawMode = false;
  selectedTableId = "";
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  els.tableId.value = "";
  els.tableNumber.value = nextAvailableTableNumber();
  els.tableLocation.value = "";
  openPanel = "builder";
  render();
  els.tableNumber.focus();
}

function armSingleTablePlacement(event) {
  event.preventDefault();
  if (!singleTablePlacementMode) return;
  const number = els.tableNumber.value.trim() || "T-00";
  if (tableNumberExists(number)) {
    window.alert(`Table ${number} already exists. Choose a different table number.`);
    return;
  }
  if (els.tableHint) els.tableHint.textContent = "Placement armed. Click the map where this table should go.";
}

function placeSingleTable(event) {
  if (!singleTablePlacementMode || mode !== "builder") return false;
  if (event.target.closest(".table-dot") || event.target.closest(".annotation")) return false;
  event.preventDefault();
  event.stopPropagation();

  const number = els.tableNumber.value.trim() || "T-00";
  if (tableNumberExists(number)) {
    window.alert(`Table ${number} already exists. Choose a different table number.`);
    return true;
  }

  const point = pointOnMap(event);
  const table = makeTable(
    uniqueId(slugFrom(number), state.tables),
    number,
    snapToGrid(point.x),
    snapToGrid(point.y),
    els.tableLocation.value.trim()
  );
  state.tables.push(table);
  selectedTableId = table.id;
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  hoverPreviewTableId = "";
  singleTablePlacementMode = false;
  saveState();
  render();
  return true;
}

function armBulkTablePlacement(event) {
  event.preventDefault();
  const duplicates = duplicateTableNumbers(generatedBulkTableNumbers());
  if (duplicates.length) {
    window.alert(`These table numbers already exist: ${[...new Set(duplicates)].join(", ")}. Change the prefix, start number or count.`);
    return;
  }
  bulkTablePlacementMode = true;
  singleTablePlacementMode = false;
  annotationDrawMode = false;
  selectedAnnotationId = "";
  if (els.bulkTableHint) els.bulkTableHint.textContent = "Placement armed. Click the map where the first table should go.";
  closeDialog(els.bulkTableDialog);
  openPanel = "";
  renderPanels();
}

function placeBulkTables(event) {
  if (!bulkTablePlacementMode || mode !== "builder") return false;
  if (event.target.closest(".table-dot") || event.target.closest(".annotation")) return false;
  event.preventDefault();
  event.stopPropagation();

  const point = pointOnMap(event);
  const numbers = generatedBulkTableNumbers();
  const duplicates = duplicateTableNumbers(numbers);
  if (duplicates.length) {
    window.alert(`These table numbers already exist: ${[...new Set(duplicates)].join(", ")}. Change the prefix, start number or count.`);
    return true;
  }
  const count = numbers.length;
  const spacing = clamp(Number(els.bulkTableSpacing?.value) || 2, 0.5, 8);
  const location = String(els.bulkTableLocation?.value || "").trim();
  const added = [];
  const columns = Math.max(1, Math.floor((98 - point.x) / spacing) + 1);

  for (let index = 0; index < count; index += 1) {
    const row = Math.floor(index / columns);
    const col = index % columns;
    const number = numbers[index];
    const x = snapToGrid(clamp(point.x + col * spacing, 0, 100));
    const y = snapToGrid(clamp(point.y + row * spacing, 0, 100));
    const table = makeTable(uniqueId(slugFrom(number), state.tables), number, x, y, location);
    state.tables.push(table);
    added.push(table);
  }

  selectedTableId = added[0]?.id || "";
  selectedStallId = "";
  selectedAnnotationId = "";
  hoverTableId = "";
  bulkTablePlacementMode = false;
  if (els.bulkTableHint) els.bulkTableHint.textContent = `Added ${added.length} tables.`;
  saveState();
  render();
  if (added[0]) scrollTableIntoView(added[0]);
  return true;
}

function deleteTable() {
  if (!selectedTableId) return;
  const table = state.tables.find((item) => item.id === selectedTableId);
  if (!table) return;
  if (!window.confirm(`Delete ${table.number}? Stalls assigned to it will become unassigned.`)) return;
  state.tables = state.tables.filter((item) => item.id !== table.id);
  state.fairDays.forEach((day) => {
    day.stalls.forEach((stall) => {
      if (stall.tableId === table.id) stall.tableId = "";
    });
  });
  selectedTableId = state.tables[0]?.id || "";
  selectedStallId = "";
  selectedTableIds.delete(table.id);
  saveState();
  render();
}

function moveSelectedTable(event, tableId = selectedTableId) {
  if (mode !== "builder") return;
  const table = state.tables.find((item) => item.id === tableId);
  if (!table) return;
  selectedTableId = table.id;
  const rect = els.mapCanvas.getBoundingClientRect();
  table.x = snapToGrid(clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100));
  table.y = snapToGrid(clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100));
  saveState();
  render();
}

function moveSelectedTableGroup(startPoint, startTables, point) {
  if (mode !== "builder" || !startTables.length) return;
  const dx = point.x - startPoint.x;
  const dy = point.y - startPoint.y;
  startTables.forEach((start) => {
    const table = state.tables.find((item) => item.id === start.id);
    if (!table) return;
    table.x = snapToGrid(clamp(start.x + dx, 0, 100));
    table.y = snapToGrid(clamp(start.y + dy, 0, 100));
  });
  saveState();
  render();
}

function saveStall(event) {
  event.preventDefault();
  const tableId = els.stallTable.value || selectedTableId;
  const categoryName = els.stallCategory.value.trim() || "Uncategorised";
  ensureCategory(categoryName);
  const id = els.stallId.value || uniqueId(slugFrom(els.stallName.value || "stall"), activeStalls());
  const existing = activeStalls().find((stall) => stall.id === id);
  const next = {
    id,
    name: els.stallName.value.trim() || "Untitled stall",
    category: categoryName,
    tableId,
    featured: els.stallFeatured.value === "true"
  };
  const alreadyAssigned = activeStalls().find((stall) => stall.tableId === tableId && stall.id !== id);
  if (alreadyAssigned) alreadyAssigned.tableId = "";
  if (existing) Object.assign(existing, next);
  else activeStalls().push(next);
  selectedStallId = id;
  selectedTableId = tableId;
  saveState();
  render();
}

function beginNewStall() {
  const next = activeStalls().length + 1;
  const id = uniqueId(`stall-${next}`, activeStalls());
  activeStalls().push(makeStall(id, `New stall ${next}`, "Uncategorised", "", false));
  selectedStallId = id;
  selectedTableId = "";
  ensureCategory("Uncategorised");
  saveState();
  render();
  openPanel = "directory";
  renderPanels();
}

function deleteStall() {
  const stall = activeStalls().find((item) => item.id === selectedStallId);
  if (!stall) return;
  if (!window.confirm(`Delete ${stall.name}?`)) return;
  setActiveStalls(activeStalls().filter((item) => item.id !== stall.id));
  selectedStallId = "";
  saveState();
  render();
}

function bulkAssignStalls(event) {
  event.preventDefault();
  const lines = els.bulkStalls.value.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return;
  const usedTables = new Set(activeStalls().map((stall) => stall.tableId).filter(Boolean));
  const emptyTables = state.tables.filter((table) => !usedTables.has(table.id));
  const additions = lines.slice(0, emptyTables.length).map((line, index) => {
    const [namePart, categoryPart] = line.split(",").map((part) => part.trim());
    const category = categoryPart || "Uncategorised";
    ensureCategory(category);
    return {
      id: uniqueId(slugFrom(namePart || `stall-${index + 1}`), activeStalls()),
      name: namePart || `Stall ${index + 1}`,
      category,
      tableId: emptyTables[index].id,
      featured: false
    };
  });
  activeStalls().push(...additions);
  selectedStallId = additions[0]?.id || selectedStallId;
  selectedTableId = additions[0]?.tableId || selectedTableId;
  els.bulkStalls.value = "";
  saveState();
  render();
}

function ensureCategory(name, color = "") {
  const cleanName = String(name || "").trim() || "Uncategorised";
  state.categories = normaliseCategories(state.categories, allFairStalls());
  if (state.categories.some((category) => category.name === cleanName)) return;
  state.categories.push({
    name: cleanName,
    color: normaliseHexColor(color) || CATEGORY_COLORS[cleanName] || generatedCategoryColor(cleanName)
  });
  state.categories = normaliseCategories(state.categories, allFairStalls());
}

function saveCategory(event) {
  event.preventDefault();
  const originalName = els.categoryOriginalName.value.trim();
  const name = els.categoryName.value.trim();
  const color = normaliseHexColor(els.categoryColor.value) || CATEGORY_COLORS.Uncategorised;
  if (!name) return;

  state.categories = normaliseCategories(state.categories, allFairStalls());
  const existing = originalName
    ? state.categories.find((category) => category.name === originalName)
    : state.categories.find((category) => category.name === name);

  if (originalName && originalName !== name) {
    state.fairDays.forEach((day) => {
      day.stalls.forEach((stall) => {
        if (stall.category === originalName) stall.category = name;
      });
    });
  }

  if (existing) {
    existing.name = name;
    existing.color = color;
  } else {
    state.categories.push({ name, color });
  }

  selectedCategoryName = name;
  categoryDraftMode = false;
  saveState();
  render();
}

function beginNewCategory() {
  selectedCategoryName = "";
  categoryDraftMode = true;
  els.categoryForm.reset();
  els.categoryOriginalName.value = "";
  els.categoryColor.value = "#d777ca";
  renderCategoryForm();
  els.categoryName.focus();
}

function deleteCategory() {
  const category = state.categories.find((item) => item.name === selectedCategoryName);
  if (!category) return;
  if (allFairStalls().some((stall) => stall.category === category.name)) {
    window.alert("This category is used by one or more stalls. Rename those stalls first, or rename the category here.");
    return;
  }
  state.categories = state.categories.filter((item) => item.name !== category.name);
  selectedCategoryName = "";
  categoryDraftMode = false;
  saveState();
  render();
}

function saveMazeMap(event) {
  event.preventDefault();
  state.mazeMapUrl = normaliseMapUrl(els.mazeMapUrl.value) || DEFAULT_MAZEMAP_URL;
  saveState();
  render();
}

function publishedState() {
  const { annotations, activeDayId, editedAt, ...data } = state;
  const publishedAt = new Date().toISOString();
  return {
    ...data,
    updatedAt: publishedAt,
    publishedAt
  };
}

function exportJson() {
  els.exportText.value = JSON.stringify(publishedState(), null, 2);
  if (typeof els.exportDialog.showModal === "function") els.exportDialog.showModal();
  else els.exportText.select();
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(publishedState(), null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "map-data.json";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function resetToLiveData() {
  if (!window.confirm("Reset this browser to the live map-data.json? Local builder changes on this device will be cleared.")) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(OLD_STORAGE_KEY);
  localDraft = false;
  window.location.reload();
}

function assignStallToTable(stallId, tableId) {
  const stalls = activeStalls();
  const stall = stalls.find((item) => item.id === stallId);
  const table = state.tables.find((item) => item.id === tableId);
  if (!stall || !table) return;
  const existing = stalls.find((item) => item.tableId === tableId && item.id !== stall.id);
  if (existing) existing.tableId = "";
  stall.tableId = tableId;
  selectedStallId = stall.id;
  selectedTableId = tableId;
  saveState();
  render();
}

function unassignSelectedTableStall() {
  const stall = stallForTable(selectedTableId);
  if (!stall) return;
  stall.tableId = "";
  selectedStallId = "";
  saveState();
  render();
}

function importJson(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!imported || !Array.isArray(imported.tables) || !(Array.isArray(imported.fairDays) || Array.isArray(imported.stalls))) {
        throw new Error("The file does not contain ReFreshers map data.");
      }
      state = normaliseState(imported);
      selectedTableId = state.tables[0]?.id || "";
      selectedStallId = activeStalls()[0]?.id || "";
      saveState();
      render();
    } catch (error) {
      window.alert(error.message || "Could not import that JSON file.");
    }
  });
  reader.readAsText(file);
}

function resetDemoData() {
  if (!window.confirm("Reset to the original ReFreshers table layout?")) return;
  state = {
    version: 3,
    mazeMapUrl: DEFAULT_MAZEMAP_URL,
    categories: structuredClone(bundledMap.categories),
    tables: structuredClone(demoTables),
    activeDayId: defaultFairDayId(),
    fairDays: structuredClone(bundledMap.fairDays),
    annotations: []
  };
  selectedTableId = state.tables[0]?.id || "";
  selectedStallId = activeStalls()[0]?.id || "";
  selectedAnnotationId = "";
  zoom = getInitialZoom();
  saveState();
  render();
}

function saveAnnotation(event) {
  event.preventDefault();
  const id = els.annotationId.value || uniqueId(slugFrom(els.annotationText.value || els.annotationType.value || "guide"), state.annotations);
  const existing = state.annotations.find((annotation) => annotation.id === id);
  const next = {
    id,
    type: els.annotationType.value,
    text: els.annotationText.value.trim(),
    x: existing?.x ?? 50,
    y: existing?.y ?? 50,
    w: existing?.w ?? (els.annotationType.value === "room" ? 18 : 10),
    h: existing?.h ?? (els.annotationType.value === "arrow" ? 0 : 8),
    color: els.annotationColor.value,
    rotation: clamp(Number(els.annotationRotation.value) || 0, -180, 180),
    size: clamp(Number(els.annotationSize.value) || 1, 0.5, 2)
  };

  if (existing) Object.assign(existing, next);
  else state.annotations.push(next);
  selectedAnnotationId = id;
  saveState();
  render();
}

function updateSelectedAnnotationSize() {
  const annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  if (!annotation) return;
  annotation.size = clamp(Number(els.annotationSize.value) || 1, 0.5, 2);
  saveState();
  renderAnnotations();
}

function beginNewAnnotation() {
  selectedAnnotationId = "";
  annotationDrawMode = false;
  els.annotationForm.reset();
  els.annotationColor.value = "#d777ca";
  els.annotationRotation.value = "0";
  els.annotationSize.value = "1";
  els.annotationType.value = "room";
  render();
  els.annotationText.focus();
}

function deleteAnnotation() {
  if (!selectedAnnotationId) return;
  const annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  if (!annotation) return;
  if (!window.confirm(`Delete ${annotation.text || annotation.type}?`)) return;
  state.annotations = state.annotations.filter((item) => item.id !== annotation.id);
  selectedAnnotationId = "";
  annotationDrawMode = false;
  saveState();
  render();
}

function armAnnotationDrawing() {
  annotationDrawMode = true;
  singleTablePlacementMode = false;
  bulkTablePlacementMode = false;
  if (!selectedAnnotationId) {
    const id = uniqueId(slugFrom(els.annotationText.value || els.annotationType.value || "guide"), state.annotations);
    state.annotations.push({
      id,
      type: els.annotationType.value,
      text: els.annotationText.value.trim() || els.annotationPreset.value || "",
      x: 50,
      y: 50,
      w: els.annotationType.value === "room" ? 18 : 10,
      h: els.annotationType.value === "arrow" ? 0 : 8,
      color: els.annotationColor.value,
      rotation: clamp(Number(els.annotationRotation.value) || 0, -180, 180),
      size: clamp(Number(els.annotationSize.value) || 1, 0.5, 2)
    });
    selectedAnnotationId = id;
    saveState();
  }
  render();
}

function quickAddAnnotation(type) {
  if (!els.annotationType) return;
  els.annotationType.value = type;
  if (type === "room") {
    els.annotationText.value = "Room";
    els.annotationColor.value = "#d777ca";
  } else if (type === "arrow") {
    els.annotationText.value = "Fair route";
    els.annotationColor.value = "#f7c0e8";
  } else if (type === "facility") {
    els.annotationText.value = "Facility";
    els.annotationColor.value = "#4fcf91";
  } else {
    els.annotationText.value = "Label";
    els.annotationColor.value = "#d777ca";
  }
  openPanel = "";
  armAnnotationDrawing();
}

function pointOnMap(event) {
  const rect = els.zoomSurface.getBoundingClientRect();
  return {
    x: round(clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100)),
    y: round(clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100))
  };
}

function placeOrStartAnnotation(event) {
  if (!annotationDrawMode || mode !== "builder") return false;
  if (event.target.closest(".table-dot") || event.target.closest(".annotation")) return false;
  event.preventDefault();
  event.stopPropagation();

  let annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  if (!annotation) {
    armAnnotationDrawing();
    annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
  }
  if (!annotation) return true;

  const point = pointOnMap(event);
  annotation.type = els.annotationType.value;
  annotation.text = els.annotationText.value.trim() || els.annotationPreset.value || annotation.text || "";
  annotation.color = els.annotationColor.value;
  annotation.rotation = clamp(Number(els.annotationRotation.value) || 0, -180, 180);
  annotation.size = clamp(Number(els.annotationSize.value) || 1, 0.5, 2);
  annotation.x = point.x;
  annotation.y = point.y;

  if (annotation.type === "label" || annotation.type === "facility") {
    annotation.w = 0;
    annotation.h = 0;
    annotationDrawMode = false;
    saveState();
    render();
    return true;
  }

  annotationDragStart = point;
  annotationJustDrew = true;
  saveState();
  render();
  return true;
}

function moveAnnotation(annotation, start, point) {
  annotation.x = round(clamp(start.x + point.x - start.pointerX, 0, 100));
  annotation.y = round(clamp(start.y + point.y - start.pointerY, 0, 100));
}

function resizeAnnotation(annotation, point) {
  if (annotation.type === "label" || annotation.type === "facility") return;
  annotation.w = round(clamp(point.x - annotation.x, -100, 100));
  annotation.h = round(clamp(point.y - annotation.y, -100, 100));
}

function rotateAnnotation(annotation, point) {
  if (annotation.type !== "room") return;
  const centerX = annotation.x + annotation.w / 2;
  const centerY = annotation.y + annotation.h / 2;
  const angle = Math.atan2(point.y - centerY, point.x - centerX) * 180 / Math.PI + 90;
  annotation.rotation = round(normaliseAngle(angle));
  els.annotationRotation.value = annotation.rotation;
}

function normaliseAngle(angle) {
  let next = ((angle + 180) % 360 + 360) % 360 - 180;
  if (next === -180) next = 180;
  return next;
}

function updateZoom(nextZoom, focalPoint = null) {
  const previousZoom = zoom;
  const next = clamp(nextZoom, 0.65, 2.6);
  if (next === previousZoom) return;

  const viewportRect = els.mapViewport.getBoundingClientRect();
  const focalX = focalPoint ? focalPoint.clientX - viewportRect.left : els.mapViewport.clientWidth / 2;
  const focalY = focalPoint ? focalPoint.clientY - viewportRect.top : els.mapViewport.clientHeight / 2;
  const mapX = (els.mapViewport.scrollLeft + focalX) / previousZoom;
  const mapY = (els.mapViewport.scrollTop + focalY) / previousZoom;

  zoom = next;
  renderMap();

  els.mapViewport.scrollLeft = mapX * zoom - focalX;
  els.mapViewport.scrollTop = mapY * zoom - focalY;
}

function schedulePinchZoom(nextZoom, focalPoint) {
  pendingPinchZoom = { nextZoom, focalPoint };
  if (pinchZoomFrame) return;
  pinchZoomFrame = requestAnimationFrame(() => {
    pinchZoomFrame = 0;
    if (!pendingPinchZoom) return;
    const { nextZoom: queuedZoom, focalPoint: queuedFocalPoint } = pendingPinchZoom;
    pendingPinchZoom = null;
    updateZoom(queuedZoom, queuedFocalPoint);
  });
}

function viewportCenterPoint() {
  const rect = els.mapViewport.getBoundingClientRect();
  return {
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2
  };
}

function distanceBetween(first, second) {
  return Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
}

function midpointBetween(first, second) {
  return {
    clientX: (first.clientX + second.clientX) / 2,
    clientY: (first.clientY + second.clientY) / 2
  };
}

function resetTouchGesture() {
  touchPanStart = null;
  touchPinchStart = null;
  pendingPinchZoom = null;
  if (pinchZoomFrame) {
    cancelAnimationFrame(pinchZoomFrame);
    pinchZoomFrame = 0;
  }
}

function isMapPanTarget(event) {
  return !event.target.closest(".table-dot, .stall-info-card, .annotation, button, input, select, textarea, a");
}

function clearMapSelectionIfNeeded() {
  if (!(selectedTableId || selectedStallId || selectedAnnotationId || hoverTableId)) return false;
  clearSelection();
  return true;
}

function handleBuilderHoverPreview(event) {
  if (mode !== "builder" || mousePanStart || multiSelectMode || annotationDrawMode) return;
  if (event.pointerType === "touch") return;
  const dot = event.target.closest?.("[data-table-id]");
  if (dot) {
    if (hoverPreviewTableId !== dot.dataset.tableId) {
      hoverPreviewTableId = dot.dataset.tableId;
      renderInfoCard();
    }
    return;
  }
  if (hoverPreviewTableId) {
    hoverPreviewTableId = "";
    renderInfoCard();
  }
}

function normaliseMapUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.toString();
  } catch {
    return "";
  }
}

function slugFrom(value) {
  return normalise(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `item-${Date.now()}`;
}

function uniqueId(stem, collection) {
  let id = stem;
  let index = 2;
  while (collection.some((item) => item.id === id)) {
    id = `${stem}-${index}`;
    index += 1;
  }
  return id;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function round(value) {
  return Math.round(value * 10) / 10;
}

function snapToGrid(value) {
  return round(Math.round(value / TABLE_GRID_STEP) * TABLE_GRID_STEP);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.modeButtons.forEach((button) => {
  if (button.dataset.mode) button.addEventListener("click", () => setMode(button.dataset.mode));
});
els.searchInput.addEventListener("input", () => {
  stallPage = 1;
  openPanel = "directory";
  render();
});
els.categoryFilter.addEventListener("change", () => {
  stallPage = 1;
  openPanel = "directory";
  closeCategoryFilterMenu();
  render();
});
els.categoryFilterButton?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleCategoryFilterMenu();
});
els.categoryFilterMenu?.addEventListener("click", (event) => {
  const option = event.target.closest("[data-category-filter-value]");
  if (!option) return;
  setCategoryFilter(option.dataset.categoryFilterValue);
});
document.addEventListener("click", (event) => {
  if (event.target.closest(".category-picker")) return;
  closeCategoryFilterMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeCategoryFilterMenu();
});
els.clearSearch.addEventListener("click", () => {
  els.searchInput.value = "";
  els.categoryFilter.value = "all";
  closeCategoryFilterMenu();
  unassignedFilter = false;
  favouritesOnly = false;
  stallPage = 1;
  render();
});
els.favouritesFilter?.addEventListener("click", () => {
  favouritesOnly = !favouritesOnly;
  stallPage = 1;
  openPanel = "directory";
  render();
});
els.unassignedFilter?.addEventListener("click", () => {
  if (mode !== "builder") return;
  unassignedFilter = !unassignedFilter;
  stallPage = 1;
  openPanel = "directory";
  render();
});
els.daySwitcher?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day-id]");
  if (!button) return;
  setActiveDay(button.dataset.dayId);
});
els.openDirectory.addEventListener("click", () => showPanel("directory"));
els.closeDirectory.addEventListener("click", () => {
  openPanel = "";
  renderPanels();
});
els.openBuilderTools.addEventListener("click", () => showPanel("builder"));
els.openBulkTableManager?.addEventListener("click", () => {
  renderBulkTableTools();
  openDialog(els.bulkTableDialog);
});
els.openStallManager?.addEventListener("click", () => {
  renderBuilderStallManager();
  openDialog(els.stallManagerDialog);
});
els.openCategoryManager?.addEventListener("click", () => {
  renderCategoryForm();
  openDialog(els.categoryManagerDialog);
});
document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => closeDialog(document.querySelector(`#${button.dataset.dialogClose}`)));
});
els.closeBuilderTools.addEventListener("click", () => {
  openPanel = "";
  renderPanels();
});
els.prevStallPage.addEventListener("click", () => {
  stallPage = Math.max(1, stallPage - 1);
  renderList();
});
els.nextStallPage.addEventListener("click", () => {
  stallPage += 1;
  renderList();
});
els.zoomOut.addEventListener("click", () => updateZoom(zoom - 0.1));
els.zoomIn.addEventListener("click", () => updateZoom(zoom + 0.1));
els.toggleMultiSelect?.addEventListener("click", () => {
  multiSelectMode = !multiSelectMode;
  if (!multiSelectMode) selectedTableIds.clear();
  selectedAnnotationId = "";
  hoverTableId = "";
  render();
});
els.clearMultiSelect?.addEventListener("click", clearMultiSelection);
els.deleteMultiSelect?.addEventListener("click", deleteSelectedTables);

els.mapViewport.addEventListener("wheel", (event) => {
  event.preventDefault();
  const zoomAmount = Math.exp(-event.deltaY * 0.002);
  updateZoom(zoom * zoomAmount, { clientX: event.clientX, clientY: event.clientY });
}, { passive: false });

els.mapViewport.addEventListener("gesturestart", (event) => {
  event.preventDefault();
  nativeGestureActive = true;
  activeTouchPointers.clear();
  resetTouchGesture();
  lastGestureScale = 1;
}, { passive: false });

els.mapViewport.addEventListener("gesturechange", (event) => {
  event.preventDefault();
  const scaleDelta = event.scale / lastGestureScale;
  lastGestureScale = event.scale;
  const focalPoint = event.clientX || event.clientY
    ? { clientX: event.clientX, clientY: event.clientY }
    : viewportCenterPoint();
  schedulePinchZoom(zoom * scaleDelta, focalPoint);
}, { passive: false });

els.mapViewport.addEventListener("gestureend", (event) => {
  event.preventDefault();
  nativeGestureActive = false;
  lastGestureScale = 1;
}, { passive: false });

els.mapViewport.addEventListener("pointerdown", (event) => {
  if (singleTablePlacementMode || bulkTablePlacementMode) return;
  if (event.pointerType === "mouse") {
    if (event.button !== 0 || !isMapPanTarget(event)) return;
    event.preventDefault();
    mousePanStart = {
      clientX: event.clientX,
      clientY: event.clientY,
      scrollLeft: els.mapViewport.scrollLeft,
      scrollTop: els.mapViewport.scrollTop,
      didMove: false
    };
    els.mapViewport.classList.add("is-panning");
    els.mapViewport.setPointerCapture(event.pointerId);
    return;
  }

  if (event.pointerType !== "touch") return;
  if (nativeGestureActive) return;
  event.preventDefault();
  if (mode === "builder" && event.target.closest(".table-dot")) return;
  activeTouchPointers.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });
  els.mapViewport.setPointerCapture(event.pointerId);

  if (activeTouchPointers.size === 1) {
    touchPanStart = {
      clientX: event.clientX,
      clientY: event.clientY,
      scrollLeft: els.mapViewport.scrollLeft,
      scrollTop: els.mapViewport.scrollTop
    };
    touchPinchStart = null;
  }

  if (activeTouchPointers.size === 2) {
    const [first, second] = [...activeTouchPointers.values()];
    touchPinchStart = {
      distance: distanceBetween(first, second),
      zoom,
      midpoint: midpointBetween(first, second)
    };
  }
}, { passive: false });

els.mapViewport.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" && mousePanStart) {
    event.preventDefault();
    const deltaX = event.clientX - mousePanStart.clientX;
    const deltaY = event.clientY - mousePanStart.clientY;
    if (Math.hypot(deltaX, deltaY) > 3) mousePanStart.didMove = true;
    els.mapViewport.scrollLeft = mousePanStart.scrollLeft - deltaX;
    els.mapViewport.scrollTop = mousePanStart.scrollTop - deltaY;
    return;
  }

  if (event.pointerType !== "touch" || !activeTouchPointers.has(event.pointerId)) return;
  if (nativeGestureActive) return;
  event.preventDefault();
  activeTouchPointers.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });

  if (activeTouchPointers.size === 1 && touchPanStart) {
    els.mapViewport.scrollLeft = touchPanStart.scrollLeft - (event.clientX - touchPanStart.clientX);
    els.mapViewport.scrollTop = touchPanStart.scrollTop - (event.clientY - touchPanStart.clientY);
    return;
  }

  if (activeTouchPointers.size >= 2 && touchPinchStart) {
    const [first, second] = [...activeTouchPointers.values()];
    const distance = distanceBetween(first, second);
    if (!touchPinchStart.distance) return;
    schedulePinchZoom(touchPinchStart.zoom * (distance / touchPinchStart.distance), midpointBetween(first, second));
  }
}, { passive: false });

els.mapViewport.addEventListener("pointermove", handleBuilderHoverPreview);

["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
  els.mapViewport.addEventListener(eventName, (event) => {
    if (event.pointerType === "mouse" && mousePanStart) {
      mapPanSuppressClick = mousePanStart.didMove;
      mousePanStart = null;
      els.mapViewport.classList.remove("is-panning");
      return;
    }

    if (event.pointerType !== "touch") return;
    if (nativeGestureActive) return;
    activeTouchPointers.delete(event.pointerId);
    if (activeTouchPointers.size === 0) {
      resetTouchGesture();
      return;
    }
    if (activeTouchPointers.size === 1) {
      const [remaining] = [...activeTouchPointers.values()];
      touchPanStart = {
        clientX: remaining.clientX,
        clientY: remaining.clientY,
        scrollLeft: els.mapViewport.scrollLeft,
        scrollTop: els.mapViewport.scrollTop
      };
      touchPinchStart = null;
    }
  }, { passive: false });
});

els.tableLayer.addEventListener("click", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot) return;
  event.stopPropagation();
  if (tableDragSuppressClick) {
    tableDragSuppressClick = false;
    return;
  }
  if (mode === "builder" && multiSelectMode) return;
  selectTable(dot.dataset.tableId);
});

els.tableLayer.addEventListener("pointerover", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot) return;
  if (mode === "builder") {
    if (multiSelectMode || annotationDrawMode) return;
    hoverPreviewTableId = dot.dataset.tableId;
    renderInfoCard();
    return;
  }
  hoverTableId = dot.dataset.tableId;
  renderInfoCard();
});

els.tableLayer.addEventListener("pointerout", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot) return;
  if (dot.contains(event.relatedTarget)) return;
  if (mode === "builder") {
    if (hoverPreviewTableId === dot.dataset.tableId) {
      hoverPreviewTableId = "";
      renderInfoCard();
    }
    return;
  }
  hoverTableId = "";
  renderInfoCard();
});

els.tableLayer.addEventListener("focusin", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot) return;
  if (mode === "builder") {
    if (multiSelectMode || annotationDrawMode) return;
    hoverPreviewTableId = dot.dataset.tableId;
    renderInfoCard();
    return;
  }
  hoverTableId = dot.dataset.tableId;
  renderInfoCard();
});

els.tableLayer.addEventListener("focusout", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot) return;
  if (mode === "builder") {
    if (hoverPreviewTableId === dot.dataset.tableId) {
      hoverPreviewTableId = "";
      renderInfoCard();
    }
    return;
  }
  hoverTableId = "";
  renderInfoCard();
});

els.tableLayer.addEventListener("pointerdown", (event) => {
  const dot = event.target.closest("[data-table-id]");
  if (!dot || mode !== "builder") return;
  event.preventDefault();
  event.stopPropagation();
  const dragTableId = dot.dataset.tableId;
  const startX = event.clientX;
  const startY = event.clientY;
  const startPoint = pointOnMap(event);
  let didMove = false;
  const wasSelectedForMulti = selectedTableIds.has(dragTableId);
  const groupDrag = multiSelectMode && selectedTableIds.has(dragTableId);
  const groupStartTables = groupDrag
    ? state.tables
      .filter((table) => selectedTableIds.has(table.id))
      .map((table) => ({ id: table.id, x: table.x, y: table.y }))
    : [];
  selectedTableId = dragTableId;
  const stall = stallForTable(dragTableId);
  selectedStallId = stall?.id || "";
  selectedAnnotationId = "";
  hoverTableId = "";
  dot.setPointerCapture?.(event.pointerId);
  if (!multiSelectMode) render();
  const move = (moveEvent) => {
    if (moveEvent.pointerId !== event.pointerId) return;
    moveEvent.preventDefault();
    if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) > 3) didMove = true;
    if (groupDrag) moveSelectedTableGroup(startPoint, groupStartTables, pointOnMap(moveEvent));
    else moveSelectedTable(moveEvent, dragTableId);
  };
  const done = () => {
    tableDragSuppressClick = didMove;
    if (multiSelectMode && !didMove) {
      if (wasSelectedForMulti) selectedTableIds.delete(dragTableId);
      else selectedTableIds.add(dragTableId);
      render();
      tableDragSuppressClick = true;
    }
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", done);
    document.removeEventListener("pointercancel", done);
  };
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerup", done);
  document.addEventListener("pointercancel", done);
});

els.stallInfoCard.addEventListener("click", (event) => {
  const tools = event.target.closest("[data-popup-table-id]");
  const annotationTools = event.target.closest("[data-popup-annotation-id]");
  if ((!tools && !annotationTools) || mode !== "builder") return;
  event.stopPropagation();
  const action = event.target.closest("[data-popup-action]")?.dataset.popupAction;

  if (annotationTools) {
    if (action === "save-annotation") {
      saveAnnotationFromPopup(annotationTools);
      return;
    }
    if (action === "delete-annotation") {
      deleteAnnotationFromPopup(annotationTools.dataset.popupAnnotationId);
    }
    return;
  }

  const tableId = tools.dataset.popupTableId;
  const stallButton = event.target.closest("[data-popup-stall-id]");

  if (stallButton) {
    assignStallToTable(stallButton.dataset.popupStallId, tableId);
    return;
  }

  if (action === "unassign-stall") {
    selectedTableId = tableId;
    unassignSelectedTableStall();
    return;
  }

  if (action === "delete-table") {
    selectedTableId = tableId;
    deleteTable();
  }
});

els.stallInfoCard.addEventListener("input", (event) => {
  const search = event.target.closest("[data-popup-search]");
  if (!search || mode !== "builder") return;
  const tools = search.closest("[data-popup-table-id]");
  const list = tools?.querySelector(".popup-assign-list");
  if (!tools || !list) return;
  const items = getAssignableStalls(tools.dataset.popupTableId, search.value).slice(0, 8);
  list.innerHTML = items.length
    ? items.map((item) => renderPopupStallOption(item, tools.dataset.popupTableId)).join("")
    : `<p class="hint">No matching stalls found.</p>`;
});

els.annotationLayer.addEventListener("click", (event) => {
  const annotation = event.target.closest("[data-annotation-id]");
  if (!annotation || mode !== "builder") return;
  event.stopPropagation();
  if (annotationDragSuppressClick) {
    annotationDragSuppressClick = false;
    return;
  }
  selectedAnnotationId = annotation.dataset.annotationId;
  selectedTableId = "";
  selectedStallId = "";
  annotationDrawMode = false;
  render();
});

els.annotationLayer.addEventListener("pointerdown", (event) => {
  const annotationElement = event.target.closest("[data-annotation-id]");
  if (!annotationElement || mode !== "builder") return;
  event.preventDefault();
  event.stopPropagation();

  const annotation = state.annotations.find((item) => item.id === annotationElement.dataset.annotationId);
  if (!annotation) return;

  selectedAnnotationId = annotation.id;
  selectedTableId = "";
  selectedStallId = "";
  annotationDrawMode = false;
  annotationInteractionSuppressCanvasClick = true;

  const handle = event.target.closest("[data-annotation-handle]");
  const action = handle?.dataset.annotationHandle || "move";
  const startPoint = pointOnMap(event);
  const start = {
    pointerX: startPoint.x,
    pointerY: startPoint.y,
    x: annotation.x,
    y: annotation.y,
    w: annotation.w,
    h: annotation.h
  };
  const startClientX = event.clientX;
  const startClientY = event.clientY;
  let didMove = false;
  annotationElement.setPointerCapture?.(event.pointerId);
  render();

  const move = (moveEvent) => {
    if (moveEvent.pointerId !== event.pointerId) return;
    moveEvent.preventDefault();
    if (Math.hypot(moveEvent.clientX - startClientX, moveEvent.clientY - startClientY) > 3) didMove = true;
    const point = pointOnMap(moveEvent);
    const current = state.annotations.find((item) => item.id === annotation.id);
    if (!current) return;
    if (action === "resize") resizeAnnotation(current, point);
    else if (action === "rotate") rotateAnnotation(current, point);
    else moveAnnotation(current, start, point);
    saveState();
    renderAnnotations();
  };

  const done = () => {
    annotationDragSuppressClick = didMove;
    saveState();
    render();
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", done);
    document.removeEventListener("pointercancel", done);
  };

  document.addEventListener("pointermove", move);
  document.addEventListener("pointerup", done);
  document.addEventListener("pointercancel", done);
});

els.mapCanvas.addEventListener("pointerdown", (event) => {
  if (!placeOrStartAnnotation(event)) return;
  const move = (moveEvent) => {
    const annotation = state.annotations.find((item) => item.id === selectedAnnotationId);
    if (!annotation || !annotationDragStart) return;
    moveEvent.preventDefault();
    const point = pointOnMap(moveEvent);
    annotation.w = round(point.x - annotationDragStart.x);
    annotation.h = round(point.y - annotationDragStart.y);
    saveState();
    renderAnnotations();
  };
  const done = () => {
    if (annotationDragStart) {
      annotationDragStart = null;
      annotationDrawMode = false;
      saveState();
      render();
    }
    els.mapCanvas.removeEventListener("pointermove", move);
    els.mapCanvas.removeEventListener("pointerup", done);
    els.mapCanvas.removeEventListener("pointercancel", done);
  };
  els.mapCanvas.addEventListener("pointermove", move);
  els.mapCanvas.addEventListener("pointerup", done);
  els.mapCanvas.addEventListener("pointercancel", done);
});

els.mapCanvas.addEventListener("click", (event) => {
  if (placeSingleTable(event)) return;
  if (placeBulkTables(event)) return;
  if (mapPanSuppressClick) {
    mapPanSuppressClick = false;
    return;
  }
  if (annotationInteractionSuppressCanvasClick) {
    annotationInteractionSuppressCanvasClick = false;
    return;
  }
  if (annotationJustDrew) {
    annotationJustDrew = false;
    return;
  }
  if (annotationDrawMode || event.target.closest(".annotation")) return;
  if (event.target.closest(".table-dot")) return;
  if (clearMapSelectionIfNeeded()) return;
  moveSelectedTable(event);
});

els.mapViewport.addEventListener("click", (event) => {
  if (event.target.closest(".table-dot, .stall-info-card, .annotation, button, input, select, textarea, a")) return;
  clearMapSelectionIfNeeded();
});

els.stallInfoCard?.addEventListener("click", (event) => {
  if (!event.target.closest("[data-info-close]")) return;
  event.stopPropagation();
  clearSelection();
});

els.stallList.addEventListener("click", (event) => {
  const clearAction = event.target.closest("[data-empty-action='clear']");
  if (clearAction) {
    els.searchInput.value = "";
    els.categoryFilter.value = "all";
    unassignedFilter = false;
    favouritesOnly = false;
    stallPage = 1;
    render();
    return;
  }
  const favouriteAction = event.target.closest("[data-favourite-stall-id]");
  if (favouriteAction) {
    event.stopPropagation();
    toggleFavourite(favouriteAction.dataset.favouriteStallId);
    if (favouritesOnly && !getFilteredStalls().length) stallPage = 1;
    render();
    return;
  }
  const mapAction = event.target.closest("[data-stall-map-id]");
  if (mapAction) {
    openPanel = "";
    selectStall(mapAction.dataset.stallMapId);
    return;
  }
  const card = event.target.closest("[data-stall-id]");
  if (card) selectStall(card.dataset.stallId);
});

els.stallInfoCard?.addEventListener("click", (event) => {
  const favouriteAction = event.target.closest("[data-favourite-stall-id]");
  if (!favouriteAction) return;
  event.stopPropagation();
  toggleFavourite(favouriteAction.dataset.favouriteStallId);
  render();
});

els.builderStallSearch?.addEventListener("input", renderBuilderStallManager);
els.builderStallList?.addEventListener("click", (event) => {
  const row = event.target.closest("[data-builder-stall-id]");
  if (!row) return;
  selectStall(row.dataset.builderStallId);
});
els.builderStallForm?.addEventListener("submit", saveBuilderStall);
els.newBuilderStall?.addEventListener("click", beginNewBuilderStall);
els.deleteBuilderStall?.addEventListener("click", deleteBuilderStall);
els.bulkStallCreateForm?.addEventListener("submit", bulkCreateStalls);

els.tableForm.addEventListener("submit", saveTable);
els.placeSingleTable?.addEventListener("click", armSingleTablePlacement);
els.newTable.addEventListener("click", beginNewTable);
els.bulkTableForm?.addEventListener("submit", armBulkTablePlacement);
els.bulkTableForm?.addEventListener("input", renderBulkTableTools);
els.deleteTable.addEventListener("click", deleteTable);
els.stallForm.addEventListener("submit", saveStall);
els.newStall?.addEventListener("click", beginNewStall);
els.deleteStall.addEventListener("click", deleteStall);
els.bulkForm?.addEventListener("submit", bulkAssignStalls);
els.quickRoom?.addEventListener("click", () => quickAddAnnotation("room"));
els.quickArrow?.addEventListener("click", () => quickAddAnnotation("arrow"));
els.quickLabel?.addEventListener("click", () => quickAddAnnotation("label"));
els.quickFacility?.addEventListener("click", () => quickAddAnnotation("facility"));
els.categoryForm?.addEventListener("submit", saveCategory);
els.newCategory?.addEventListener("click", beginNewCategory);
els.deleteCategory?.addEventListener("click", deleteCategory);
els.categoryList?.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-category-name]");
  if (!chip) return;
  selectedCategoryName = chip.dataset.categoryName;
  categoryDraftMode = false;
  renderCategoryForm();
});
els.annotationForm?.addEventListener("submit", saveAnnotation);
els.annotationSize?.addEventListener("input", updateSelectedAnnotationSize);
els.drawAnnotation?.addEventListener("click", armAnnotationDrawing);
els.newAnnotation?.addEventListener("click", beginNewAnnotation);
els.deleteAnnotation?.addEventListener("click", deleteAnnotation);
els.annotationPreset?.addEventListener("change", () => {
  if (!els.annotationPreset.value) return;
  els.annotationText.value = els.annotationPreset.value;
  if (["Fair Entrance", "Fair Exit"].includes(els.annotationPreset.value)) {
    els.annotationType.value = "facility";
    els.annotationColor.value = els.annotationPreset.value === "Fair Entrance" ? "#4fcf91" : "#e84b61";
  } else if (["Toilets", "Accessible Toilets", "Welfare Room", "Information", "First Aid"].includes(els.annotationPreset.value)) {
    els.annotationType.value = "facility";
  }
});
if (els.mapForm) els.mapForm.addEventListener("submit", saveMazeMap);
els.exportData.addEventListener("click", exportJson);
document.querySelectorAll(".download-data").forEach((button) => button.addEventListener("click", downloadJson));
els.resetLiveData?.addEventListener("click", resetToLiveData);
els.importData.addEventListener("change", () => {
  const [file] = els.importData.files;
  if (file) importJson(file);
  els.importData.value = "";
});
els.resetDemo?.addEventListener("click", resetDemoData);

setMode(document.body.dataset.initialMode || "visitor");
applyUrlState();
render();
focusInitialView();
loadPublishedData();
