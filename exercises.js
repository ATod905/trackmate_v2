/* TrackMate 6 exercise library: one list that every screen and programme reads.
   Built 14 Dec 2026 from the review sheet 'TrackMate 6 - exercise library'. Edit the sheet, then rebuild this file. */
const TM_EQUIPMENT = {DB: 'Dumbbells (per hand)', BB: 'Barbell', KB: 'Kettlebell', MB: 'Medicine ball', BND: 'Resistance band', BW: 'Bodyweight', MCH: 'Machine', CBL: 'Cable'};
const TM_CATEGORIES = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Cardio', 'Mobility', 'Yoga'];
/* popular = shown first in the picker (Aleks can change these in the sheet's "Show first" column).
   uses = how many built-in programmes use the exercise. */
const TM_EXERCISES = [
{
"name": "Alternating Dumbbell Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Stand with dumbbells at your sides, palms facing forward. Curl one weight up, lower it, then curl the other. Keep your elbows pinned and your body still.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Barbell Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps",
"howTo": "Attach a straight bar to a low cable and hold it with palms facing up. Curl it up to your shoulders, elbows still. Lower slowly to straight arms.",
"alternatives": [
"Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls"
],
"uses": 1
},
{
"name": "Barbell Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps, forearms",
"howTo": "Stand holding the bar at shoulder width, palms facing forward and elbows at your sides. Curl the bar up to your shoulders without moving your elbows forward. Lower slowly to straight arms.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
],
"popular": true
},
{
"name": "Bayesian Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps (long head)",
"howTo": "Stand facing away from a low cable with the handle in one hand behind you. Curl it forward and up while keeping your elbow behind your body. Lower slowly and switch arms.",
"alternatives": [
"Cable Curl",
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl"
]
},
{
"name": "Bench Dip",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps",
"howTo": "Sit on the edge of a bench, hands beside your hips, and slide forward off it. Lower by bending your elbows to about 90 degrees, then push back up. Bend your knees to make it easier.",
"alsoCalled": [
"Bench Dips"
],
"alternatives": [
"Chair Dips",
"Dips (Triceps Focus)"
],
"uses": 1
},
{
"name": "Bicep Spider Curls + Rope Hammer Curls (Superset)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Do a set of spider curls on an incline bench, then go straight into rope hammer curls on a low cable. Keep your elbows still on both. Rest after the pair.",
"alternatives": [
"DB Hammer Curl + EZ-Bar Curl (Superset)",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls"
],
"uses": 1
},
{
"name": "Biceps + Triceps (Superset)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, triceps",
"howTo": "Pair one bicep exercise with one tricep exercise, doing them back to back with no rest. Use controlled reps on both. Rest after the pair."
},
{
"name": "Biceps Machine or Cable Curl",
"category": "Arms",
"equipment": "MCH",
"type": "strength",
"muscles": "Biceps",
"howTo": "Use the bicep curl machine or a cable with a bar. Curl up with your elbows still, squeezing at the top. Lower slowly to straight arms.",
"alternatives": [
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls",
"Open Arm Curls"
],
"uses": 1
},
{
"name": "Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps",
"howTo": "Stand facing a low cable with a straight bar, palms up. Curl the bar up to your shoulders with your elbows pinned. Lower slowly; the cable keeps tension the whole way.",
"alternatives": [
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls"
],
"uses": 3,
"popular": true
},
{
"name": "Cable Curl + Rope Pushdown (Superset)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps, triceps",
"howTo": "Do cable curls on a low pulley, then rope pushdowns on a high pulley, back to back. Keep your elbows at your sides throughout. Rest after the pair.",
"alternatives": [
"Cable Curl",
"Tricep Pushdown",
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Cable Tricep Pushdown (Rope)",
"Hammer Curl"
]
},
{
"name": "Cable Tricep Kickback",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hinge forward and hold a low cable handle with your upper arm by your side. Straighten your arm back until it's in line with your body. Return slowly and switch arms after your reps.",
"alsoCalled": [
"Cable Kickback"
],
"alternatives": [
"Two-Arm Tricep Kickbacks",
"Flip-Grip Twist Tricep Kickbacks",
"Dumbbell Kickback",
"Resistance Band Kickback"
],
"uses": 1
},
{
"name": "Cable Tricep Pushdown (Bar)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Stand facing a high cable with a straight or V bar, elbows at your sides. Push the bar down until your arms are straight. Let it rise slowly to just above parallel without your elbows moving.",
"alsoCalled": [
"Bar Pushdown",
"Cable Tri Pushdown (Bar)",
"Cable Tricep Pushdown - Bar"
],
"alternatives": [
"Tricep Pushdown",
"Cable Tricep Pushdown (Rope)",
"Tricep Pushdown (Single Arm)",
"Resistance Band Pushdown"
]
},
{
"name": "Cable Tricep Pushdown (Rope)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Stand facing a high cable with a rope, elbows tucked at your sides. Push the rope down until your arms are straight, pulling the ends apart at the bottom. Let it rise until your forearms are just above parallel, keeping your elbows still.",
"alsoCalled": [
"Rope Pushdown",
"Rope Tricep Pushdown",
"Cable Tri Pushdown (Rope)",
"Cable Tricep Pushdown - Rope",
"Rope Triceps Pushdown",
"Rope Pushdowns",
"Triceps Rope Pushdown",
"Rope Pressdown"
],
"alternatives": [
"Tricep Pushdown",
"Cable Tricep Pushdown (Bar)",
"Tricep Pushdown (Single Arm)",
"Resistance Band Pushdown"
],
"uses": 6,
"popular": true
},
{
"name": "Chair Dips",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps",
"howTo": "Place your hands on the edge of a sturdy chair and slide off with your legs bent. Lower until your elbows reach 90 degrees, then press up. Keep your back close to the chair.",
"alternatives": [
"Bench Dip",
"Dips (Triceps Focus)"
],
"uses": 2
},
{
"name": "Chin-Up (Biceps Focus)",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Biceps, lats",
"howTo": "Hang with palms facing you, hands slightly closer than shoulder width. Pull up until your chin clears the bar, focusing on squeezing your biceps. Lower slowly to straight arms."
},
{
"name": "Close-Grip Bench Press",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps, chest",
"howTo": "Grip the bar about shoulder-width apart. Lower it to your lower chest with elbows tucked close, then press up. Keep your wrists straight.",
"alternatives": [
"JM Press",
"Tate Press",
"Neutral-Grip Close-Grip Bench Press"
],
"uses": 1
},
{
"name": "Close-Grip Push-Up",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps, chest",
"howTo": "Place your hands under your shoulders with elbows close to your sides. Lower your chest to the floor, then push back up. Keep your body straight."
},
{
"name": "Concentration Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Sit on a bench and rest the back of your upper arm against your inner thigh. Curl the dumbbell up towards your shoulder, squeezing at the top. Lower slowly and finish all reps before switching.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Congdon Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Curl the dumbbells up with palms facing up. At the top, turn your palms to face each other and lower in a hammer position. Turn back at the bottom. For exact form, follow the P90X video.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls",
"In-Out Hammer Curls"
],
"uses": 1
},
{
"name": "Congdon Locomotives",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Hinge forward slightly with dumbbells hanging. Alternate curls, one up while the other lowers, like the wheels of a train. Keep your torso still. For exact form, follow the P90X video.",
"uses": 1
},
{
"name": "Cross-Body Hammer Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Brachialis, forearms",
"howTo": "Hold dumbbells with palms facing in. Curl one dumbbell across your body towards the opposite shoulder, then lower and switch. Keep your elbows close to your sides.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Crouching Cohen Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Crouch down with your elbows resting on the inside of your knees, holding dumbbells. Curl both weights up towards your shoulders. Lower slowly. For exact form, follow the P90X video.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 2
},
{
"name": "Curl-Up / Hammer Downs",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Curl the dumbbells up with palms facing up. Turn them to a hammer grip at the top and lower slowly with palms facing in. Switch back at the bottom each rep.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "DB Hammer Curl + EZ-Bar Curl (Superset)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis, forearms",
"howTo": "Do a set of dumbbell hammer curls, then go straight into EZ-bar curls with no rest. Keep your elbows tight and curl with control on both. Rest after the pair.",
"alternatives": [
"Bicep Spider Curls + Rope Hammer Curls (Superset)",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls"
],
"uses": 1
},
{
"name": "Dips (Triceps Focus)",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps",
"howTo": "Support yourself on parallel bars with your body upright. Lower until your elbows reach about 90 degrees, then press back up. Keep your torso vertical to focus on your triceps.",
"alternatives": [
"Bench Dip",
"Chair Dips"
],
"popular": true
},
{
"name": "Drag Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps (long head)",
"howTo": "Hold a bar against your thighs. Curl it up by dragging it along your body, letting your elbows travel back. Lower the same way.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Dumbbell Cross-Body Blows",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Shoulders, triceps, core",
"howTo": "Hold light dumbbells at your chest. Punch one across your body at shoulder height, rotating your torso, then return and punch with the other. Move quickly but with control. For exact form, follow the P90X video.",
"uses": 1
},
{
"name": "Dumbbell Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Stand holding dumbbells at your sides, palms facing forward. Curl both weights up to your shoulders, keeping your elbows still. Lower slowly without swinging.",
"alsoCalled": [
"Dumbbell Bicep Curls",
"Standing Bicep Curls"
],
"alternatives": [
"Hammer Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls",
"In-Out Hammer Curls"
],
"uses": 2,
"popular": true
},
{
"name": "Dumbbell Kickback",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hinge forward with one hand on a bench and a dumbbell in the other, upper arm by your side. Straighten your arm back until it's fully extended. Lower slowly and switch sides.",
"alternatives": [
"Two-Arm Tricep Kickbacks",
"Flip-Grip Twist Tricep Kickbacks",
"Cable Tricep Kickback",
"Resistance Band Kickback"
]
},
{
"name": "EZ-Bar Cable Curls",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps",
"howTo": "Attach an EZ bar to a low cable and hold the angled grips. Curl up towards your shoulders with your elbows pinned. Lower slowly.",
"alternatives": [
"Cable Curl",
"Barbell Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls"
],
"uses": 1
},
{
"name": "EZ-Bar Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps, forearms",
"howTo": "Hold the angled grips of an EZ bar with palms facing slightly in. Curl up towards your shoulders, keeping your elbows pinned to your sides. Lower slowly to straight arms.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "EZ-Bar Curl + Skull Crushers (Superset)",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps, triceps",
"howTo": "Do EZ-bar curls, then lie down and do skull crushers with the same bar. Keep your elbows still on both. Rest after the pair.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Fat-Grip Dumbbell Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, forearms, grip",
"howTo": "Fit thick grips over the dumbbell handles. Curl as normal with your elbows still. The thicker handle works your grip and forearms harder.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Flip-Grip Twist Tricep Kickbacks",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Do a dumbbell kickback, and as your arm straightens, twist your palm to face up. Twist back as you lower. Finish all reps before switching sides. For exact form, follow the P90X video.",
"alternatives": [
"Two-Arm Tricep Kickbacks",
"Cable Tricep Kickback",
"Dumbbell Kickback",
"Resistance Band Kickback"
],
"uses": 1
},
{
"name": "Floor Skull Crushers",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on the floor holding a bar or dumbbells over your chest. Lower them towards your forehead until your upper arms touch the floor. Press back up."
},
{
"name": "Front-to-Back Tricep Extensions",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench with a dumbbell in each hand above your chest. Lower them towards your forehead, press up, then lower behind your head and press up. Alternate front and back each rep. For exact form, follow the P90X video.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Lying Tricep Extension (Dumbbell)",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Full Supination Concentration Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Do a concentration curl, starting with your palm facing in. Twist your palm up as you curl so it faces your shoulder at the top. Lower and untwist slowly. For exact form, follow the P90X video.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "Hammer Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Brachialis, biceps, forearms",
"howTo": "Stand holding dumbbells at your sides with palms facing each other. Curl the weights up while keeping your elbows pinned and your palms facing in. Lower under control without swinging.",
"alsoCalled": [
"Hammer Curls"
],
"alternatives": [
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls",
"In-Out Hammer Curls"
],
"uses": 4,
"popular": true
},
{
"name": "Hammer Curl + Tricep Pushdown (Superset)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Brachialis, biceps, triceps",
"howTo": "Do a set of hammer curls, then go straight into tricep pushdowns. Keep your elbows pinned on both. Rest after the pair.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "High Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps (peak)",
"howTo": "Stand between two high pulleys holding a handle in each hand, arms out to the sides. Curl the handles towards your ears, keeping your upper arms level. Return slowly.",
"alternatives": [
"Cable Curl",
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl"
]
},
{
"name": "In & Out Bicep Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Curl the dumbbells up with your arms close to your sides. On the next rep, curl with your arms out wide. Alternate between in and out each rep.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "In-Out Hammer Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Brachialis, forearms",
"howTo": "Do a hammer curl in front of you, then on the next rep curl out to the sides. Keep your palms facing in throughout. Alternate in and out each rep.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "Incline Dumbbell Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps (long head)",
"howTo": "Sit back on a bench set to about 45 degrees with your arms hanging straight down. Curl the dumbbells up without letting your elbows move forward. Lower slowly to a full stretch.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 3,
"popular": true
},
{
"name": "Incline Hammer Curls (Dumbbell)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Brachialis, biceps",
"howTo": "Sit back on an incline bench with dumbbells hanging, palms facing each other. Curl the weights up keeping your palms in and elbows still. Lower slowly to a full stretch.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "Isometric Curl Hold",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Curl the weight up until your elbows are at 90 degrees and hold it still. Keep your elbows at your sides for the time set. Log the seconds held as reps.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Isometric Tricep Extension Hold",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hold a weight with your arms partly extended overhead or in a pushdown position. Hold still for the time set. Log the seconds held as reps.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)"
]
},
{
"name": "JM Press",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench with a close grip on the bar. Lower it towards your upper chest by bending your elbows forward, a mix of a bench press and a skull crusher. Press it back up.",
"alternatives": [
"Close-Grip Bench Press",
"Tate Press",
"Neutral-Grip Close-Grip Bench Press"
]
},
{
"name": "Low Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps",
"howTo": "Stand close to a low pulley holding the handle or bar. Curl up with your elbows tucked. Lower slowly to a full stretch.",
"alternatives": [
"Cable Curl",
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl"
]
},
{
"name": "Lying Tricep Extension (Barbell)",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench holding a bar or EZ bar over your chest with a narrow grip. Bend your elbows to lower it towards your forehead, keeping your upper arms still. Straighten your arms to press it back up; this is the same movement some people call a skull crusher.",
"alsoCalled": [
"Skull Crusher",
"Barbell Skull Crusher",
"EZ-Bar Skull Crusher"
],
"alternatives": [
"Rope Triceps Extensions",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Overhead Rope Tricep Extension",
"Side-Leaning Tricep Extensions"
]
},
{
"name": "Lying Tricep Extension (Dumbbell)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench with dumbbells held over your chest, palms facing in. Bend your elbows to lower the weights beside your head, keeping your upper arms still. Straighten your arms back up; this is the same movement some people call a skull crusher.",
"alsoCalled": [
"Skull Crusher (Dumbbell)",
"Dumbbell Skull Crusher",
"Lying Triceps Extensions (Dumbbell)"
],
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Lying Tricep Extensions",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on your back holding dumbbells over your chest. Bend your elbows to lower the weights beside your head, then straighten your arms. Keep your upper arms still.",
"alternatives": [
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Lying-Down Tricep Extensions",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on the floor or a bench with dumbbells above your chest. Lower them towards your ears by bending only your elbows. Press back up. For exact form, follow the P90X video.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Machine Bicep Curl",
"category": "Arms",
"equipment": "MCH",
"type": "strength",
"muscles": "Biceps",
"howTo": "Sit with your upper arms flat on the pad and grip the handles. Curl the handles up towards your shoulders. Lower slowly to a full stretch.",
"alternatives": [
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls",
"Open Arm Curls"
]
},
{
"name": "Machine Tricep Extension",
"category": "Arms",
"equipment": "MCH",
"type": "strength",
"muscles": "Triceps",
"howTo": "Sit with your upper arms on the pad and grip the handles. Straighten your arms against the resistance. Return slowly.",
"alternatives": [
"Rope Triceps Extensions",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Overhead Rope Tricep Extension",
"Side-Leaning Tricep Extensions"
]
},
{
"name": "Neutral-Grip Close-Grip Bench Press",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps, chest",
"howTo": "Lie on a bench holding dumbbells pressed together, palms facing each other. Lower them to your chest with elbows tucked. Press back up keeping the dumbbells touching.",
"alternatives": [
"Close-Grip Bench Press",
"Tate Press",
"JM Press"
]
},
{
"name": "Offset Dumbbell Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, forearms",
"howTo": "Hold the dumbbells off-centre, with your hand against the inner plate. Curl as normal, keeping your wrists straight against the uneven load. Lower slowly.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "One-Arm Concentration Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Sit or crouch with your elbow braced on your inner thigh. Curl the dumbbell up, squeezing your bicep at the top. Lower slowly, then switch arms.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "One-Arm Corkscrew Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Start with your palm facing back. Curl the dumbbell up while twisting your palm until it faces your shoulder at the top. Untwist as you lower and switch arms after your reps. For exact form, follow the P90X video.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "One-Arm Cross-Body Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Curl one dumbbell across your body towards the opposite shoulder. Lower slowly. Finish all reps before switching arms.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "Open Arm Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Hold dumbbells with your arms turned out slightly from your sides, palms facing forward. Curl up keeping your elbows at that angle. Lower slowly.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Strip-Set Curls",
"Static Arm Curls",
"In-Out Hammer Curls"
],
"uses": 1
},
{
"name": "Overhead Cable Tricep Extension",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Face away from a low or mid cable, holding the attachment behind your head. Straighten your arms overhead. Lower slowly with your elbows pointing forward.",
"alternatives": [
"Rope Triceps Extensions",
"Overhead Rope Tricep Extension",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions"
]
},
{
"name": "Overhead Dumbbell Tricep Extension",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Hold one dumbbell overhead with both hands under the top plate. Lower it behind your head by bending your elbows, keeping them pointing up. Straighten your arms to lift it back.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)"
]
},
{
"name": "Overhead Rope Tricep Extension",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Face away from a cable with a rope held behind your head, elbows pointing forward. Extend your arms overhead until straight. Lower slowly behind your head, keeping your elbows still.",
"alsoCalled": [
"Overhead Cable Tricep Extension (Rope)",
"Overhead Triceps Extension (Rope)",
"Overhead Rope Extension"
],
"alternatives": [
"Rope Triceps Extensions",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions"
],
"uses": 4,
"popular": true
},
{
"name": "Overhead Tricep Extensions",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hold one dumbbell overhead with both hands. Lower it behind your head and press it back up, keeping your elbows close to your head. Move slowly.",
"alternatives": [
"Lying Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Overhead Triceps Extensions (Rope or DB)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Use a cable rope or a single dumbbell held overhead. Lower behind your head with elbows pointing forward or up, then straighten your arms. Keep your upper arms still.",
"alternatives": [
"Triceps Rope Pushdowns + Dips (Superset)",
"Rope Triceps Extensions",
"Overhead Rope Tricep Extension",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions"
]
},
{
"name": "Preacher Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps (short head)",
"howTo": "Sit at the preacher bench with your upper arms flat on the pad, holding a bar or dumbbells. Curl the weight up, then lower it slowly until your arms are nearly straight. Don't let it drop at the bottom.",
"alsoCalled": [
"Preacher Curls"
],
"alternatives": [
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls"
],
"uses": 1,
"popular": true
},
{
"name": "Resistance Band Curl",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Biceps",
"howTo": "Stand on the band with the handles at your sides, palms forward. Curl up to your shoulders, keeping your elbows pinned. Lower slowly against the band.",
"alternatives": [
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls",
"Open Arm Curls"
]
},
{
"name": "Resistance Band Hammer Curl",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Brachialis, forearms",
"howTo": "Stand on the band with palms facing each other. Curl up, keeping your palms in. Lower slowly.",
"alternatives": [
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls",
"Open Arm Curls"
]
},
{
"name": "Resistance Band Kickback",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Triceps",
"howTo": "Anchor the band low in front of you and hinge forward. Straighten your arm back against the band. Return slowly.",
"alternatives": [
"Cable Tricep Kickback",
"Two-Arm Tricep Kickbacks",
"Flip-Grip Twist Tricep Kickbacks",
"Dumbbell Kickback"
]
},
{
"name": "Resistance Band Overhead Extension",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Stand on the band and hold it behind your head. Straighten your arms overhead. Lower slowly.",
"alternatives": [
"Rope Triceps Extensions",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Overhead Rope Tricep Extension",
"Side-Leaning Tricep Extensions"
]
},
{
"name": "Resistance Band Preacher Curl",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Biceps",
"howTo": "Rest your upper arms on a bench or ball with the band anchored under it. Curl the handles up towards your shoulders. Lower slowly against the band.",
"alternatives": [
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl",
"Congdon Curls",
"Open Arm Curls"
]
},
{
"name": "Resistance Band Pushdown",
"category": "Arms",
"equipment": "BND",
"type": "strength",
"muscles": "Triceps",
"howTo": "Anchor the band high and hold it with elbows tucked. Push down until your arms are straight. Return slowly.",
"alternatives": [
"Tricep Pushdown",
"Cable Tricep Pushdown (Rope)",
"Cable Tricep Pushdown (Bar)",
"Tricep Pushdown (Single Arm)"
]
},
{
"name": "Reverse Barbell Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Forearms, brachialis",
"howTo": "Hold a bar with palms facing down, hands shoulder-width apart. Curl it up to your shoulders, keeping your wrists straight. Lower slowly.",
"alsoCalled": [
"Reverse Barbell Curls"
],
"alternatives": [
"Preacher Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls"
],
"uses": 1
},
{
"name": "Reverse Curls",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Forearms, brachialis",
"howTo": "Hold a bar or dumbbells with an overhand grip. Curl up to your shoulders without bending your wrists. Lower slowly.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Reverse EZ-Bar Curl",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Forearms, brachialis",
"howTo": "Hold an EZ bar with palms facing down. Curl it up with your elbows at your sides and wrists straight. Lower slowly.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Reverse Wrist Curls (Barbell)",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Forearm extensors",
"howTo": "Rest your forearms on your thighs holding a bar with palms facing down. Lift the back of your hands up, then lower slowly. Use lighter weight than wrist curls.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Reverse Wrist Curls (Dumbbell)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Forearm extensors",
"howTo": "Rest your forearms on your thighs holding dumbbells palms down. Raise the back of your hands up, then lower slowly. Keep your forearms still.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Rope Triceps Extensions",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Use a rope on a cable and straighten your arms against it, pushing down or overhead as your program sets. Keep your elbows still and squeeze at the end. Return slowly.",
"alsoCalled": [
"Cable Tricep Extension (Rope)"
],
"alternatives": [
"Overhead Rope Tricep Extension",
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions"
],
"uses": 1
},
{
"name": "Seated Wrist Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Forearm flexors",
"howTo": "Sit with your forearms on your thighs, palms up, weights hanging past your knees. Curl your wrists up and lower slowly. Use light weight and full range.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Side Tri-Rises",
"category": "Arms",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on your side with your bottom arm across your body and your top hand on the floor in front of your chest. Push through your top hand to lift your upper body. Lower slowly and switch sides after your reps. For exact form, follow the P90X video.",
"uses": 2
},
{
"name": "Side-Leaning Tricep Extensions",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lean to one side with a dumbbell held overhead in the opposite hand. Lower it behind your head and extend back up. Finish all reps before switching sides. For exact form, follow the P90X video.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)",
"Rope Triceps Extensions"
],
"uses": 1
},
{
"name": "Single-Arm Cable Curl",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Biceps",
"howTo": "Hold a single handle on a low cable. Curl it up towards your shoulder with your elbow still. Lower slowly and switch arms after your reps.",
"alternatives": [
"Cable Curl",
"Barbell Cable Curl",
"EZ-Bar Cable Curls",
"Hammer Curl",
"Dumbbell Curl",
"Preacher Curl"
]
},
{
"name": "Single-Arm Overhead Dumbbell Extension",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps (long head)",
"howTo": "Hold a dumbbell overhead in one hand. Lower it behind your head, keeping your elbow pointing up. Straighten your arm and switch after your reps.",
"alternatives": [
"Lying Tricep Extensions",
"Overhead Tricep Extensions",
"Lying-Down Tricep Extensions",
"Side-Leaning Tricep Extensions",
"Front-to-Back Tricep Extensions",
"Lying Tricep Extension (Dumbbell)"
]
},
{
"name": "Skull Crusher (Dumbbell)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench with dumbbells held over your chest, palms facing in. Bend your elbows to lower the weights beside your head. Straighten your arms back up, keeping your elbows pointing at the ceiling.",
"alsoCalled": [
"Lying Tricep Extension (Dumbbell)",
"Skull Crushers - Dumbbell"
]
},
{
"name": "Skull Crushers - Barbell",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a flat bench holding a bar over your chest with a narrow grip. Bend your elbows to lower the bar towards your forehead, keeping your upper arms still. Straighten your arms to press it back up.",
"alsoCalled": [
"Lying Tricep Extension (Barbell)"
]
},
{
"name": "Skull Crushers - EZ-Bar",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench holding an EZ bar over your chest. Lower it towards your forehead by bending your elbows only. Press back up to straight arms.",
"alsoCalled": [
"Lying Tricep Extension (EZ-Bar)"
],
"popular": true
},
{
"name": "Spider Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps (short head)",
"howTo": "Lie chest-down on an incline bench with your arms hanging straight down. Curl the weights up, squeezing at the top. Lower slowly to straight arms.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Spider Curls (Dumbbell, Side Grip)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, brachialis",
"howTo": "Lie chest-down on an incline bench holding dumbbells with palms facing each other. Curl them up, keeping your upper arms vertical. Lower slowly.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
],
"uses": 1
},
{
"name": "Static Arm Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Curl one dumbbell up to 90 degrees and hold it there while you do curls with the other arm. Switch roles halfway through the set. Keep both elbows at your sides. For exact form, follow the P90X video.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"In-Out Hammer Curls"
],
"uses": 2
},
{
"name": "Strip-Set Curls",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Do curls with a heavy dumbbell until you near failure, then immediately pick up a lighter pair and continue. Drop the weight once or twice more. Log the heaviest weight used.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Static Arm Curls",
"In-Out Hammer Curls"
],
"uses": 1
},
{
"name": "Tate Press",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Lie on a bench with dumbbells over your chest, palms facing your feet. Bend your elbows outwards to lower the weights onto your chest. Press back up, keeping your upper arms still.",
"alternatives": [
"Close-Grip Bench Press",
"Neutral-Grip Close-Grip Bench Press",
"JM Press"
]
},
{
"name": "Throw the Bomb",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hold one dumbbell behind your head with both hands. Straighten your arms to lift it overhead, as if throwing. Lower slowly behind your head.",
"uses": 1
},
{
"name": "Tricep Pushdown",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Stand facing a high cable with a bar or rope, elbows tucked at your sides. Push down until your arms are straight, then let it rise slowly to just above parallel. Keep your elbows still throughout.",
"alsoCalled": [
"Cable Tri Pushdown",
"Tricep Pressdown",
"Cable Pushdowns",
"Triceps Pushdowns"
],
"alternatives": [
"Cable Tricep Pushdown (Rope)",
"Cable Tricep Pushdown (Bar)",
"Tricep Pushdown (Single Arm)",
"Resistance Band Pushdown"
],
"uses": 2,
"popular": true
},
{
"name": "Tricep Pushdown (Single Arm)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hold a single handle on a high cable with one hand, elbow at your side. Push down until your arm is straight. Return slowly and switch arms after your reps.",
"alsoCalled": [
"Single-Arm Pushdown",
"Single-Arm Cable Extension"
],
"alternatives": [
"Tricep Pushdown",
"Cable Tricep Pushdown (Rope)",
"Cable Tricep Pushdown (Bar)",
"Resistance Band Pushdown"
]
},
{
"name": "Triceps Rope Pushdowns + Dips (Superset)",
"category": "Arms",
"equipment": "CBL",
"type": "strength",
"muscles": "Triceps",
"howTo": "Do a set of rope pushdowns, then go straight into dips or bench dips. Keep your elbows tucked on both. Rest after the pair.",
"alternatives": [
"Overhead Triceps Extensions (Rope or DB)",
"Tricep Pushdown",
"Cable Tricep Pushdown (Rope)",
"Bench Dip",
"Chair Dips",
"Cable Tricep Pushdown (Bar)"
],
"uses": 1
},
{
"name": "Twenty-Ones",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Biceps",
"howTo": "Do seven half curls from the bottom to halfway, seven from halfway to the top, then seven full curls. That's 21 reps with no rest. Use a lighter weight than your normal curls.",
"uses": 1
},
{
"name": "Two-Arm Tricep Kickbacks",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Triceps",
"howTo": "Hinge forward with a flat back, holding dumbbells with upper arms by your sides. Straighten both arms back at once. Return slowly.",
"alternatives": [
"Flip-Grip Twist Tricep Kickbacks",
"Cable Tricep Kickback",
"Dumbbell Kickback",
"Resistance Band Kickback"
],
"uses": 1
},
{
"name": "Wrist Curls (Barbell)",
"category": "Arms",
"equipment": "BB",
"type": "strength",
"muscles": "Forearm flexors",
"howTo": "Sit with your forearms on your thighs, holding a bar with palms up and wrists past your knees. Curl your wrists up, then lower slowly. Keep your forearms flat.",
"alternatives": [
"Preacher Curl",
"Reverse Barbell Curl",
"Cable Curl",
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls"
]
},
{
"name": "Wrist Curls (Dumbbell)",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Forearm flexors",
"howTo": "Rest your forearms on your thighs or a bench, holding dumbbells palms up. Curl your wrists up as far as you can, then lower slowly. Keep the movement small and controlled.",
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Zottman Curl",
"category": "Arms",
"equipment": "DB",
"type": "strength",
"muscles": "Biceps, forearms",
"howTo": "Curl dumbbells up with palms facing up. At the top, turn your palms to face down and lower slowly. Turn back to palms up at the bottom.",
"alsoCalled": [
"Zottman Curls"
],
"alternatives": [
"Hammer Curl",
"Dumbbell Curl",
"Congdon Curls",
"Open Arm Curls",
"Strip-Set Curls",
"Static Arm Curls"
]
},
{
"name": "Assisted Chin-Up - Underhand Grip",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, biceps",
"howTo": "Kneel or stand on the assisted machine with palms facing you, hands shoulder-width apart. Pull until your chin clears the handles. Lower slowly to straight arms.",
"alternatives": [
"Chin-Up",
"Reverse Grip Chin-Ups"
],
"uses": 1
},
{
"name": "Assisted Pull-Up",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Use the assisted pull-up machine or a band, and log the assistance as your weight. Pull until your chin clears the bar, then lower slowly to straight arms. Use less assistance over time as you get stronger.",
"alternatives": [
"Assisted Pull-Up - Overhand Grip",
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups"
]
},
{
"name": "Assisted Pull-Up - Overhand Grip",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Kneel or stand on the assisted machine with palms facing away. Pull until your chin clears the handles, driving your elbows down. Lower slowly to straight arms.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups"
],
"uses": 1
},
{
"name": "Australian Row",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Hang under a bar set at waist height, heels on the floor and body straight. Pull your chest up to the bar, squeezing your shoulder blades together. Lower until your arms are straight.",
"alternatives": [
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
]
},
{
"name": "Back Extension",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lower back, glutes, hamstrings",
"howTo": "Set the hyperextension bench so the pad sits just below your hips. Lower your upper body towards the floor with a flat back, then raise it until your body is in a straight line. Don't swing up past straight; hold a weight to your chest to make it harder.",
"alsoCalled": [
"Back Extension / Hyperextension",
"Lower Back Extensions",
"Lower Back Hyperextensions"
],
"alternatives": [
"Reverse Hyperextension"
],
"uses": 2
},
{
"name": "Barbell Romanian Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Hamstrings, glutes, lower back",
"howTo": "Stand holding the bar in front of your thighs, knees slightly bent. Push your hips back and slide the bar down your legs until you feel a stretch in your hamstrings, keeping your back flat. Squeeze your glutes to stand back up.",
"alsoCalled": [
"Romanian Deadlift"
],
"alternatives": [
"Trap Bar Deadlift",
"Dumbbell Romanian Deadlift",
"Sumo Deadlift",
"Deficit Deadlift",
"Stiff-Leg Deadlift",
"Conventional Deadlift"
],
"uses": 5,
"popular": true
},
{
"name": "Bent-Over Barbell Row",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Hinge forward until your torso is nearly parallel to the floor, back flat and knees soft. Pull the bar to your lower ribs, driving your elbows back. Lower with control without standing up between reps.",
"alsoCalled": [
"Bent-Over Barbell Rows"
],
"alternatives": [
"One-Arm DB Rows or Machine Row (Superset)",
"Wide-Grip Pull-Ups or Lat Pulldown",
"Straight-Arm Rope Pulldown",
"T-Bar Row",
"Machine Row",
"Seated Cable Row"
],
"uses": 1,
"popular": true
},
{
"name": "Chest-Supported Dumbbell Row",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Mid-back, lats, rear delts",
"howTo": "Lie face down on an incline bench holding a dumbbell in each hand. Row the weights up beside your ribs, squeezing your shoulder blades together. Lower to straight arms; the bench keeps your lower back out of it.",
"alsoCalled": [
"Chest-Supported Row"
],
"alternatives": [
"Reverse Grip Bent-Over Rows",
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row"
],
"uses": 3,
"popular": true
},
{
"name": "Chin-Up",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, biceps",
"howTo": "Hang from the bar with palms facing you, hands shoulder-width apart. Pull until your chin is over the bar, keeping your elbows in front of you. Lower all the way to straight arms.",
"alsoCalled": [
"Chin-Ups"
],
"alternatives": [
"Reverse Grip Chin-Ups",
"Assisted Chin-Up - Underhand Grip"
],
"uses": 1
},
{
"name": "Close-Grip High Pulldown",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, teres major, biceps",
"howTo": "Sit tall at the pulldown with a close grip. Pull the bar only to chin or upper-chest height, keeping your elbows close and squeezing your lats. Control the bar back up to a full stretch.",
"alternatives": [
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown (Close Grip)"
],
"uses": 1
},
{
"name": "Closed-Grip Overhand Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, mid-back, biceps",
"howTo": "Hang with palms facing away and hands close together, almost touching. Pull your chin over the bar, keeping your body still. Lower all the way down with control.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups"
],
"uses": 2
},
{
"name": "Conventional Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Glutes, hamstrings, lower back, traps",
"howTo": "Stand with your mid-foot under the bar and grip it just outside your legs. Brace, keep your back flat and push the floor away to stand up, keeping the bar close to your legs. Lower by pushing your hips back, and reset on the floor each rep.",
"alternatives": [
"Trap Bar Deadlift",
"Barbell Romanian Deadlift",
"Dumbbell Romanian Deadlift",
"Sumo Deadlift",
"Deficit Deadlift",
"Stiff-Leg Deadlift"
],
"popular": true
},
{
"name": "Corn Cob Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, upper back, obliques",
"howTo": "Pull up with a wide grip, then at the top shift your chin towards one hand and then the other before lowering. Keep the movement slow and controlled. Alternate which side you go to first each rep. For exact form, follow the P90X video.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 1
},
{
"name": "Deficit Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Glutes, hamstrings, lower back",
"howTo": "Stand on a low platform so the bar starts lower than usual. Deadlift with a flat back, pushing the floor away and keeping the bar close. Use lighter weight than your normal deadlift.",
"alternatives": [
"Trap Bar Deadlift",
"Barbell Romanian Deadlift",
"Dumbbell Romanian Deadlift",
"Sumo Deadlift",
"Stiff-Leg Deadlift",
"Conventional Deadlift"
]
},
{
"name": "Dumbbell Romanian Deadlift",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Hamstrings, glutes, lower back",
"howTo": "Stand holding a dumbbell in each hand in front of your thighs, knees slightly bent. Push your hips back and lower the weights close to your legs until you feel a stretch in your hamstrings. Squeeze your glutes to stand back up.",
"alsoCalled": [
"Romanian Deadlift (DB)"
],
"alternatives": [
"Trap Bar Deadlift",
"Barbell Romanian Deadlift",
"Sumo Deadlift",
"Deficit Deadlift",
"Stiff-Leg Deadlift",
"Conventional Deadlift"
],
"uses": 1
},
{
"name": "Dumbbell Row",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Place one hand and knee on a bench, back flat, holding a dumbbell in the other hand. Pull the dumbbell to your hip, keeping your elbow close. Lower to a full stretch and finish all reps before switching sides.",
"alternatives": [
"Reverse Grip Bent-Over Rows",
"Chest-Supported Dumbbell Row",
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row"
],
"popular": true
},
{
"name": "Elbows-Out Lawnmowers",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Upper back, rear delts",
"howTo": "Set up as for lawnmowers, but pull the dumbbell up with your elbow flaring out to the side. Finish with your elbow level with your shoulder. Lower slowly, then switch sides.",
"uses": 1
},
{
"name": "Face Pull",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Rear delts, upper back, rotator cuff",
"howTo": "Set a rope at upper-chest height or higher and hold the ends with palms facing in. Pull the rope towards your face, separating the ends and driving your elbows high and wide. Pause, squeezing your upper back, then return slowly.",
"alsoCalled": [
"Face Pulls",
"Rope Face Pull"
],
"alternatives": [
"Wide Face Pull (Upper Back Focus)",
"Resistance Band Face Pull"
],
"uses": 5,
"popular": true
},
{
"name": "Good Morning",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Hamstrings, lower back, glutes",
"howTo": "Rest a bar across your upper back with soft knees. Push your hips back and lower your chest towards parallel with a flat back. Drive your hips forward to stand; start light."
},
{
"name": "Heavy Pants",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Hinge forward with a flat back, holding a heavy dumbbell in each hand. Pull both weights up to your hips at the same time, as if hauling up a heavy pair of trousers. Lower slowly to straight arms. For exact form, follow the P90X video.",
"alsoCalled": [
"Heavy Pants (DB)"
],
"uses": 1
},
{
"name": "Horizontal Row (Cable or Machine - Neutral or Wide)",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Mid-back, lats, rear delts",
"howTo": "Use a seated cable row or row machine with a neutral or wide handle. Pull to your lower ribs with your chest tall and shoulder blades squeezing. Return slowly to straight arms.",
"alternatives": [
"Seated Cable Row",
"Single-Arm Cable Row",
"T-Bar Row",
"Machine Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
],
"uses": 1
},
{
"name": "Inverted Row",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Lie under a bar or Smith machine bar set at hip height and grip it just wider than your shoulders. Keeping your body straight from head to heels, pull your chest to the bar. Lower with control.",
"alternatives": [
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
]
},
{
"name": "Inverted Row (Feet Elevated)",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Set up as an inverted row but with your feet on a bench, so more of your weight is lifted. Pull your chest to the bar with your body rigid. Lower slowly to straight arms.",
"alternatives": [
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
]
},
{
"name": "Jefferson Curl",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Spine mobility, hamstrings",
"howTo": "Stand on a box holding a light weight with straight legs. Slowly roll down one vertebra at a time, letting the weight lower past your toes, then roll back up the same way. Use very light weight and move slowly."
},
{
"name": "Kroc Row",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, upper back, grip",
"howTo": "Brace one hand on a bench and hold a heavy dumbbell in the other. Row it to your hip for high reps with a little body movement allowed. Keep your back flat and control the lowering.",
"alternatives": [
"Reverse Grip Bent-Over Rows",
"Chest-Supported Dumbbell Row",
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row"
]
},
{
"name": "Lat Pulldown",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Sit with your thighs locked under the pad and grip the bar just wider than your shoulders. Pull the bar to your upper chest by driving your elbows down and back, leaning back only slightly. Let it rise under control until your arms are straight.",
"alsoCalled": [
"Lat Pulldowns"
],
"alternatives": [
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown (Close Grip)"
],
"uses": 3,
"popular": true
},
{
"name": "Lat Pulldown (Close Grip)",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, mid-back, biceps",
"howTo": "Use a close-grip handle or hold the bar with hands about a fist apart. Pull to your upper chest, keeping your elbows close to your body and your chest lifted. Let the weight rise slowly until your arms are fully extended.",
"alsoCalled": [
"Lat Pulldown - Close Grip"
],
"alternatives": [
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown"
]
},
{
"name": "Lat Pulldown (Wide Grip)",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats (outer), upper back, biceps",
"howTo": "Grip the bar well outside shoulder width with your thighs locked under the pad. Pull the bar to your upper chest, driving your elbows down towards your sides. Control it back up until your arms are straight, without swinging.",
"alsoCalled": [
"Lat Pulldown - Wide Grip",
"Wide-Grip Lat Pulldown"
],
"alternatives": [
"Lat Pulldown",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown (Close Grip)"
],
"uses": 1
},
{
"name": "Lawnmowers",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Stand in a split stance holding a dumbbell in the hand on the side of your back foot, other hand resting on your front knee. Pull the dumbbell up to your hip, as if starting a lawnmower, keeping your back flat. Lower slowly and switch sides after your reps.",
"alsoCalled": [
"Lawnmowers (DB)"
],
"uses": 2
},
{
"name": "Machine Row",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Sit with your chest against the pad and grip the handles. Pull the handles back until your elbows pass your sides, squeezing your shoulder blades. Return slowly to straight arms.",
"alsoCalled": [
"Seated Row Machine"
],
"alternatives": [
"Single-Arm Machine Row",
"T-Bar Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Reverse Grip Bent-Over Rows"
],
"uses": 2
},
{
"name": "Max-Rep Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Do as many strict pull-ups as you can with good form, using any grip. Lower fully between reps and stop when you can no longer pull your chin over the bar. Log your total reps.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 1
},
{
"name": "Meadows Row",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Lats, upper back",
"howTo": "Stand side-on to a landmine bar and grip the thick end with one hand, staggering your stance. Row the bar up beside your hip, leading with your elbow. Lower to a full stretch and finish all reps before switching sides.",
"alternatives": [
"T-Bar Row",
"Bent-Over Barbell Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Single-Arm Machine Row"
]
},
{
"name": "Neutral-Grip Lat Pulldown",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, mid-back, biceps",
"howTo": "Attach a neutral-grip handle so your palms face each other. Pull the handle to your upper chest, driving your elbows down and back. Return slowly to a full stretch at the top.",
"alternatives": [
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown (Close Grip)"
],
"uses": 3
},
{
"name": "Neutral-Grip Pull-Up",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, biceps, forearms",
"howTo": "Hang from parallel handles with palms facing each other. Pull your chest up towards the handles until your chin clears them. Lower slowly to straight arms.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups"
]
},
{
"name": "One-Arm DB Rows or Machine Row (Superset)",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Do a set of one-arm dumbbell rows, then go straight into machine rows with no rest. On both, pull towards your hip and squeeze your back at the top. Lower with control each rep.",
"alternatives": [
"Bent-Over Barbell Row",
"Wide-Grip Pull-Ups or Lat Pulldown",
"Straight-Arm Rope Pulldown",
"Reverse Grip Bent-Over Rows",
"Chest-Supported Dumbbell Row",
"T-Bar Row"
]
},
{
"name": "One-Arm Row (Dumbbell or Machine)",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, rear delts",
"howTo": "Use a dumbbell on a bench or a single-arm row machine. Pull the handle towards your hip, keeping your torso still and your elbow close. Lower to a full stretch, then switch sides.",
"alternatives": [
"Reverse Grip Bent-Over Rows",
"Chest-Supported Dumbbell Row",
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row"
],
"uses": 1
},
{
"name": "Pendlay Row",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Upper back, lats",
"howTo": "Hinge until your back is parallel to the floor with the bar resting on the ground. Pull it explosively to your lower chest, then return it to the floor and reset each rep. Keep your back flat and still throughout.",
"alternatives": [
"T-Bar Row",
"Bent-Over Barbell Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Single-Arm Machine Row"
]
},
{
"name": "Pull-Up",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Hang from the bar with hands just wider than your shoulders, palms facing away. Pull your chest up until your chin clears the bar, keeping your legs still. Lower all the way down to straight arms before the next rep.",
"alsoCalled": [
"Pull-Ups (Assisted if needed)",
"Pull-Ups"
],
"alternatives": [
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 3,
"popular": true
},
{
"name": "Pull-Up / Weighted Pull-Up",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Do strict pull-ups with your bodyweight, or add weight with a belt or a dumbbell between your feet once your reps are easy. Pull your chin over the bar without swinging. Lower fully to straight arms each rep.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups"
],
"uses": 2
},
{
"name": "Rack Pull",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Upper back, traps, glutes",
"howTo": "Set the bar on safety pins around knee height. Grip it, brace and stand up by driving your hips forward. Lower back to the pins under control."
},
{
"name": "Resistance Band Face Pull",
"category": "Back",
"equipment": "BND",
"type": "strength",
"muscles": "Rear delts, upper back",
"howTo": "Anchor a band at face height and hold an end in each hand. Pull towards your face with your elbows high, separating your hands. Return slowly.",
"alternatives": [
"Face Pull",
"Wide Face Pull (Upper Back Focus)"
]
},
{
"name": "Resistance Band Lat Pulldown",
"category": "Back",
"equipment": "BND",
"type": "strength",
"muscles": "Lats, upper back",
"howTo": "Anchor a band high and hold an end in each hand, kneeling or seated. Pull your elbows down to your sides, squeezing your back. Return slowly against the band.",
"alternatives": [
"Lat Pulldown",
"Straight-Arm Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Rope Pulldown"
]
},
{
"name": "Resistance Band Row",
"category": "Back",
"equipment": "BND",
"type": "strength",
"muscles": "Mid-back, lats",
"howTo": "Anchor the band at chest height or loop it round your feet. Pull the handles to your ribs, squeezing your shoulder blades together. Let your arms straighten slowly.",
"alternatives": [
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
]
},
{
"name": "Resistance Band Straight-Arm Pulldown",
"category": "Back",
"equipment": "BND",
"type": "strength",
"muscles": "Lats",
"howTo": "Anchor the band overhead and hold it with arms straight in front of you. Sweep your hands down to your thighs, keeping your arms nearly straight. Return slowly to the start.",
"alternatives": [
"Lat Pulldown",
"Straight-Arm Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Rope Pulldown"
]
},
{
"name": "Reverse Grip Bent-Over Rows",
"category": "Back",
"equipment": "DB",
"type": "strength",
"muscles": "Lats, mid-back, biceps",
"howTo": "Hinge forward with a flat back, holding dumbbells with palms facing forward. Row the weights up to your waist, keeping your elbows close. Lower slowly to straight arms.",
"alternatives": [
"Chest-Supported Dumbbell Row",
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row"
],
"uses": 1
},
{
"name": "Reverse Grip Chin-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, biceps",
"howTo": "Hang with palms facing you, hands shoulder-width apart. Pull until your chin clears the bar, then lower all the way to straight arms. Keep your legs still and avoid kipping.",
"alternatives": [
"Chin-Up",
"Assisted Chin-Up - Underhand Grip"
],
"uses": 2
},
{
"name": "Reverse Hyperextension",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Glutes, hamstrings, lower back",
"howTo": "Lie face down on the reverse hyper machine or a high bench with your hips at the edge. Lift your legs until they're in line with your body, squeezing your glutes. Lower with control.",
"alternatives": [
"Back Extension"
]
},
{
"name": "Ring Row",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Hold gymnastic rings or a suspension trainer and lean back with straight arms and a straight body. Pull your chest up to your hands, squeezing your shoulder blades. Walk your feet forward to make it harder.",
"alternatives": [
"T-Bar Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row"
]
},
{
"name": "Seal Row",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Mid-back, lats, rear delts",
"howTo": "Lie face down on a raised flat bench with the bar or dumbbells below you. Pull the weight up to the underside of the bench, squeezing your shoulder blades. Lower to straight arms; the bench stops you using momentum.",
"alternatives": [
"T-Bar Row",
"Bent-Over Barbell Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Single-Arm Machine Row"
]
},
{
"name": "Seated Cable Row",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Mid-back, lats, biceps",
"howTo": "Sit with your feet on the platform, knees soft, holding the handle with straight arms. Pull it to your lower ribs while keeping your torso upright and squeezing your shoulder blades. Let your arms straighten slowly without rocking.",
"alsoCalled": [
"Horizontal Row (Cable)"
],
"alternatives": [
"Single-Arm Cable Row",
"T-Bar Row",
"Machine Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row",
"Reverse Grip Bent-Over Rows"
],
"uses": 2,
"popular": true
},
{
"name": "Single-Arm Cable Row",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Lats, mid-back",
"howTo": "Sit or stand facing a low cable with one handle. Pull it to your hip, keeping your torso square and still. Return to a full stretch and finish all reps before switching sides.",
"alsoCalled": [
"One-Arm Cable Row"
],
"alternatives": [
"Seated Cable Row",
"T-Bar Row",
"Machine Row",
"Bent-Over Barbell Row",
"Single-Arm Machine Row",
"Reverse Grip Bent-Over Rows"
],
"uses": 3
},
{
"name": "Single-Arm Lat Pulldown",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Lats, upper back",
"howTo": "Kneel or sit facing a high cable and hold a single handle in one hand. Pull your elbow down to your side, keeping your torso still and your chest up. Let it rise to a full stretch, then finish all reps before switching arms.",
"alternatives": [
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown"
]
},
{
"name": "Single-Arm Machine Row",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, mid-back",
"howTo": "Sit at the row machine and hold one handle. Pull it back past your side while keeping your chest on the pad. Return slowly and finish all reps before switching arms.",
"alternatives": [
"Machine Row",
"T-Bar Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Bent-Over Barbell Row",
"Reverse Grip Bent-Over Rows"
],
"uses": 1
},
{
"name": "Stiff-Leg Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Hamstrings, lower back, glutes",
"howTo": "Stand with the bar at your thighs and your knees only just unlocked. Hinge forward with a flat back until you feel a strong hamstring stretch. Return to standing by driving your hips forward.",
"alternatives": [
"Trap Bar Deadlift",
"Barbell Romanian Deadlift",
"Dumbbell Romanian Deadlift",
"Sumo Deadlift",
"Deficit Deadlift",
"Conventional Deadlift"
]
},
{
"name": "Straight-Arm Pulldown",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Lats, teres major",
"howTo": "Face a high cable holding a straight bar, arms nearly straight. Sweep the bar down to your thighs in an arc, keeping your chest tall. Let it rise slowly back to eye level.",
"alternatives": [
"Straight-Arm Rope Pulldown",
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Single-Arm Lat Pulldown"
],
"uses": 1
},
{
"name": "Straight-Arm Pulldown or Dumbbell Pullover",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Lats, chest, triceps",
"howTo": "Use the cable for straight-arm pulldowns, or lie across a bench with one dumbbell held over your chest for pullovers. For the pullover, lower the weight behind your head with soft elbows, then pull it back over your chest. Keep both movements slow and controlled.",
"alternatives": [
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown",
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown"
],
"uses": 1
},
{
"name": "Straight-Arm Rope Pulldown",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Lats, teres major, long head of triceps",
"howTo": "Face a high cable holding a rope with arms nearly straight. Pull the rope down in an arc to your thighs, pulling the ends apart at the bottom. Return slowly with your chest kept tall.",
"alternatives": [
"Wide-Grip Pull-Ups or Lat Pulldown",
"Bent-Over Barbell Row",
"Straight-Arm Pulldown",
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown"
],
"uses": 1
},
{
"name": "Sumo Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Glutes, inner thighs, hamstrings, lower back",
"howTo": "Take a wide stance with toes turned out and grip the bar inside your knees. Push your knees out and drive through your feet to stand, keeping your chest up. Lower with control along the same path.",
"alternatives": [
"Trap Bar Deadlift",
"Barbell Romanian Deadlift",
"Dumbbell Romanian Deadlift",
"Deficit Deadlift",
"Stiff-Leg Deadlift",
"Conventional Deadlift"
]
},
{
"name": "Switch Grip Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, biceps, forearms",
"howTo": "Hang with one palm facing you and the other facing away. Pull your chin over the bar and lower with control. Switch hand positions halfway through your reps. For exact form, follow the P90X video.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 2
},
{
"name": "T-Bar Row",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Mid-back, lats",
"howTo": "Straddle the T-bar or landmine and grip the handles with a flat back and soft knees. Pull the weight towards your chest, driving your elbows back. Lower with control without rounding your back.",
"alternatives": [
"Bent-Over Barbell Row",
"Machine Row",
"Seated Cable Row",
"Single-Arm Cable Row",
"Single-Arm Machine Row",
"Reverse Grip Bent-Over Rows"
],
"uses": 1
},
{
"name": "Towel Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, forearms, grip",
"howTo": "Drape a towel over the bar on each side and hold the ends. Pull up until your hands reach chin height, then lower slowly. The thick grip works your forearms hard, so stop if your grip fails.",
"alternatives": [
"Pull-Up",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Wide Front Pull-Ups",
"Switch Grip Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 1
},
{
"name": "Trap Bar Deadlift",
"category": "Back",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes, hamstrings, back",
"howTo": "Stand inside the trap bar and grip the handles at your sides. Brace and push through the floor to stand tall, keeping your back flat. Lower by bending at the hips and knees together.",
"alsoCalled": [
"Trap-Bar Deadlift"
],
"alternatives": [
"Barbell Romanian Deadlift",
"Dumbbell Romanian Deadlift",
"Sumo Deadlift",
"Deficit Deadlift",
"Stiff-Leg Deadlift",
"Conventional Deadlift"
],
"uses": 3
},
{
"name": "Wide Face Pull (Upper Back Focus)",
"category": "Back",
"equipment": "CBL",
"type": "strength",
"muscles": "Upper back, traps, rear delts",
"howTo": "Set the rope at chest height and pull with your elbows flared wide. Finish with your hands level with your face and your shoulder blades squeezed together. Return slowly without letting your shoulders round forward.",
"alternatives": [
"Face Pull",
"Resistance Band Face Pull"
],
"uses": 1
},
{
"name": "Wide Front Pull-Ups",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats (outer), upper back",
"howTo": "Grip the bar well outside shoulder width, palms facing away. Pull your chest towards the bar, keeping your elbows wide. Lower fully between reps.",
"alternatives": [
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups",
"Corn Cob Pull-Ups",
"Switch Grip Pull-Ups",
"Closed-Grip Overhand Pull-Ups"
],
"uses": 2
},
{
"name": "Wide-Grip Pull-Ups or Lat Pulldown",
"category": "Back",
"equipment": "BW",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Do wide-grip pull-ups if you can manage the reps, otherwise use the lat pulldown. On either, grip wide, pull your chest towards the bar and drive your elbows down. Lower with control to straight arms.",
"alternatives": [
"Bent-Over Barbell Row",
"One-Arm DB Rows or Machine Row (Superset)",
"Straight-Arm Rope Pulldown",
"Pull-Up",
"Towel Pull-Ups",
"Max-Rep Pull-Ups"
]
},
{
"name": "Wide-Grip and/or Close-Grip Lat Pulldown",
"category": "Back",
"equipment": "MCH",
"type": "strength",
"muscles": "Lats, upper back, biceps",
"howTo": "Do your sets with a wide grip, a close grip, or split them between both. Pull the bar to your upper chest with your chest lifted and elbows driving down. Control every rep back up to straight arms.",
"alternatives": [
"Lat Pulldown",
"Lat Pulldown (Wide Grip)",
"Close-Grip High Pulldown",
"Neutral-Grip Lat Pulldown",
"Straight-Arm Pulldown",
"Straight-Arm Rope Pulldown"
],
"uses": 1
},
{
"name": "Active Recovery",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Whole body",
"howTo": "Light movement on a rest day, such as walking, easy cycling, swimming or stretching. Keep it easy enough that you finish feeling fresher. Log the time spent.",
"alternatives": [
"Brisk Walk",
"Easy Run"
]
},
{
"name": "Air Bike / Assault Bike",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Whole body, heart and lungs",
"howTo": "Push and pull the handles as you pedal; the harder you work, the more resistance there is. Great for short, hard intervals. Log your time and effort from 1 to 10.",
"alternatives": [
"Bike (Stationary)",
"Spin Bike",
"Upright Bike",
"Recumbent Bike"
]
},
{
"name": "Airborne Heismans",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Legs, agility, power",
"howTo": "Leap sideways off one foot and land on the other, driving the opposite knee up, like the Heisman trophy pose. Leap back the other way. Keep the landings soft and controlled.",
"uses": 2
},
{
"name": "Arm Erg / Upper Body Erg",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Shoulders, arms, heart and lungs",
"howTo": "Sit facing the machine and turn the handles in a smooth cycling motion. Keep your back upright. Log your time and effort from 1 to 10."
},
{
"name": "Battle Ropes",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Shoulders, arms, core",
"howTo": "Hold a rope end in each hand in a half squat. Make fast, alternating waves for the work period, keeping your core tight. Log your rounds."
},
{
"name": "Bike (Stationary)",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, quads",
"howTo": "Set the seat so your knee is slightly bent at the bottom of each pedal stroke. Ride at a steady pace or follow intervals, adjusting resistance as needed. Log your time, resistance as incline, and how hard it felt from 1 to 10.",
"alternatives": [
"Treadmill",
"Rowing Machine",
"Stair Climber",
"Spin Bike",
"Upright Bike",
"Recumbent Bike"
],
"uses": 1,
"popular": true
},
{
"name": "Box Jump",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Stand facing a sturdy box. Swing your arms and jump onto it, landing softly with both feet in a half squat. Step down rather than jumping down.",
"alsoCalled": [
"Box Jumps"
],
"alternatives": [
"Broad Jumps"
],
"uses": 2
},
{
"name": "Box Jump / Squat Jump",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Do box jumps if you have a box, otherwise squat jumps on the floor. Land softly with bent knees every time. Step down from the box between reps.",
"alternatives": [
"Box Jump",
"Broad Jumps"
],
"uses": 1
},
{
"name": "Box Step Overs",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Legs, heart and lungs",
"howTo": "Step up onto a box with one foot and over to the other side, stepping down. Turn and repeat. Move steadily and keep each step controlled."
},
{
"name": "Brisk Walk",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Walk quickly enough that your breathing picks up but you can still talk. Swing your arms and keep a steady pace. Log your time and how hard it felt from 1 to 10.",
"alternatives": [
"Active Recovery",
"Easy Run"
]
},
{
"name": "Broad Jumps",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Legs, power",
"howTo": "Stand with feet hip-width apart. Swing your arms and jump forward as far as you can, landing softly in a half squat. Reset before each jump.",
"alternatives": [
"Box Jump"
]
},
{
"name": "Cross Trainer (Elliptical)",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs, arms",
"howTo": "Stand tall and push and pull the handles as your legs move in a smooth oval. Add resistance or incline to make it harder. Log your time and effort from 1 to 10.",
"alsoCalled": [
"Elliptical",
"Elliptical Trainer",
"Cross Trainer"
],
"popular": true
},
{
"name": "Double Unders",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Calves, heart and lungs, coordination",
"howTo": "Jump slightly higher than normal and spin the rope fast enough to pass under twice per jump. Keep your wrists doing the work. Log the number done as reps or rounds."
},
{
"name": "Easy Run",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Run at a relaxed pace where you could hold a conversation. Keep it easy; this builds fitness without tiring you for your next session. Log your time and how hard it felt from 1 to 10.",
"alternatives": [
"Brisk Walk",
"Active Recovery",
"Les Mills BodyPump",
"HYROX"
]
},
{
"name": "Farmer's Carry",
"category": "Cardio",
"equipment": "DB",
"type": "strength",
"muscles": "Grip, traps, core",
"howTo": "Hold a heavy dumbbell or kettlebell in each hand at your sides. Walk with short, steady steps, standing tall with your shoulders back. Log the weight per hand and the number of lengths as reps.",
"alsoCalled": [
"Farmer’s Carries"
],
"alternatives": [
"Loaded Carry",
"Suitcase Carry",
"Farmer's Carry (Heavy)",
"Overhead Carry",
"Yoke Carry"
],
"popular": true
},
{
"name": "Farmer's Carry (Heavy)",
"category": "Cardio",
"equipment": "DB",
"type": "strength",
"muscles": "Grip, traps, core",
"howTo": "Pick up the heaviest dumbbells or kettlebells you can hold safely, one in each hand. Walk tall with short steps for the set distance. Put them down with control when your grip starts to go.",
"alsoCalled": [
"Farmer’s Carry (Heavy)",
"Heavy Farmer Carry"
],
"alternatives": [
"Loaded Carry",
"Suitcase Carry",
"Farmer's Carry",
"Overhead Carry",
"Yoke Carry"
],
"uses": 3
},
{
"name": "HIIT",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Heart and lungs, whole body",
"howTo": "Alternate short, hard work bursts with recovery, such as 30 seconds on and 30 seconds off. Pick moves you can do with good form when tired. Log your total time and how hard it felt from 1 to 10.",
"alternatives": [
"HYROX",
"Les Mills BodyPump - Heavy",
"Les Mills BodyPump"
],
"popular": true
},
{
"name": "HYROX",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Whole body, heart and lungs",
"howTo": "A fitness race of eight 1 km runs, each followed by a workout station such as sled push, rowing or wall balls. Log your total time. Note any stations you trained separately.",
"alternatives": [
"Les Mills BodyPump",
"Easy Run",
"Brisk Walk",
"Active Recovery"
]
},
{
"name": "Hill Sprints",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Legs, power, heart and lungs",
"howTo": "Sprint up a short hill for 10 to 20 seconds at near full effort. Walk back down slowly to recover before the next one. Log the number of sprints as rounds."
},
{
"name": "Hot Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, balance, heart and lungs",
"howTo": "Yoga in a heated room. Drink plenty of water and ease off if you feel dizzy. Log the session length.",
"alternatives": [
"Yoga",
"Pilates",
"Active Recovery"
]
},
{
"name": "Incline Treadmill Walk",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, glutes, calves",
"howTo": "Set an incline and a pace you can walk briskly without holding the rails. Stand tall and take natural strides, letting your arms swing. Log your time, incline and how hard it felt from 1 to 10.",
"alsoCalled": [
"Incline Walk"
],
"alternatives": [
"Treadmill",
"Stair Climber",
"Treadmill Jog",
"Treadmill Run",
"Treadmill Walk"
],
"uses": 1,
"popular": true
},
{
"name": "Jump Rope",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Calves, heart and lungs",
"howTo": "Turn the rope with your wrists, keeping your elbows close. Jump just high enough to clear it, landing softly on the balls of your feet. Log your time or rounds.",
"popular": true
},
{
"name": "Les Mills BodyPump",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Whole body",
"howTo": "A barbell class with high reps to music, working each muscle group in turn. Pick weights you can control for every track. Log the class length and how hard it felt.",
"alternatives": [
"HYROX",
"Easy Run",
"Brisk Walk",
"Active Recovery"
]
},
{
"name": "Les Mills BodyPump - Heavy",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Whole body",
"howTo": "A heavier BodyPump session with fewer reps per track. Use weights that challenge you but keep good form. Log the class length and how hard it felt.",
"alternatives": [
"Les Mills BodyPump",
"HYROX",
"HIIT"
]
},
{
"name": "Loaded Carry",
"category": "Cardio",
"equipment": "DB",
"type": "strength",
"muscles": "Grip, core, traps",
"howTo": "Carry a heavy weight in any position your program sets: at your sides, at your chest or overhead. Walk tall with short, steady steps. Log the weight and lengths as reps.",
"alternatives": [
"Suitcase Carry",
"Farmer's Carry (Heavy)",
"Farmer's Carry",
"Overhead Carry",
"Yoke Carry"
],
"uses": 3
},
{
"name": "Overhead Carry",
"category": "Cardio",
"equipment": "DB",
"type": "strength",
"muscles": "Shoulders, core",
"howTo": "Press a dumbbell or kettlebell overhead and lock your arm. Walk slowly, keeping your ribs down and the weight stacked over your shoulder. Switch arms each length.",
"alternatives": [
"Loaded Carry",
"Suitcase Carry",
"Farmer's Carry (Heavy)",
"Farmer's Carry",
"Yoke Carry"
]
},
{
"name": "Pilates",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Core, posture, flexibility",
"howTo": "Slow, controlled movements focusing on your core, breathing and alignment. Move with precision rather than speed. Log the session length.",
"alternatives": [
"Yoga",
"Hot Yoga",
"Active Recovery"
]
},
{
"name": "Prowler Push",
"category": "Cardio",
"equipment": "MCH",
"type": "strength",
"muscles": "Legs, glutes, heart and lungs",
"howTo": "Grip the prowler's poles low or high and lean in. Drive it forward with fast, strong steps. Log the weight and lengths as reps."
},
{
"name": "Recumbent Bike",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Sit back in the seat with your legs nearly straight at the far point of each stroke. Pedal at a steady pace; it's easy on the back and joints. Log your time, resistance and effort from 1 to 10.",
"alternatives": [
"Bike (Stationary)",
"Spin Bike",
"Upright Bike"
]
},
{
"name": "Rowing Machine",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Legs, back, heart and lungs",
"howTo": "Push with your legs first, then lean back slightly and pull the handle to your lower ribs. Return in reverse: arms, then body, then legs. Aim for strong, steady strokes and log your time and effort.",
"alternatives": [
"Treadmill",
"Bike (Stationary)",
"Ski Erg"
],
"popular": true
},
{
"name": "Select Activity",
"category": "Cardio",
"equipment": null,
"type": "session",
"muscles": "Your choice",
"howTo": "Choose any cardio or conditioning session you enjoy for this optional day. Keep it moderate so you recover for the next week. Log what you did and for how long.",
"uses": 3
},
{
"name": "Shuttle Runs",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Legs, agility, heart and lungs",
"howTo": "Set two markers about 10 to 20 metres apart. Sprint to one, touch the ground, turn and sprint back. Rest between rounds and log them as rounds."
},
{
"name": "Ski Erg",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Lats, core, heart and lungs",
"howTo": "Stand facing the machine and pull the handles down by hinging at the hips and driving your arms. Return tall and repeat in a steady rhythm. Log your time and effort from 1 to 10.",
"alternatives": [
"Rowing Machine",
"Bike (Stationary)",
"Treadmill"
]
},
{
"name": "Sled Pull",
"category": "Cardio",
"equipment": "MCH",
"type": "strength",
"muscles": "Back, legs, grip",
"howTo": "Attach a rope or straps to the sled. Walk backwards pulling it, or pull it towards you hand over hand. Log the weight and lengths as reps."
},
{
"name": "Sled Push",
"category": "Cardio",
"equipment": "MCH",
"type": "strength",
"muscles": "Legs, glutes, heart and lungs",
"howTo": "Hold the sled handles with straight arms and lean in at about 45 degrees. Drive it forward with short, powerful steps. Log the sled weight and the number of lengths as reps."
},
{
"name": "Spin Bike",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Set the saddle at hip height and the handlebars level or slightly higher. Ride steady or in intervals, using the resistance dial rather than spinning out of control. Log your time and effort from 1 to 10.",
"alternatives": [
"Bike (Stationary)",
"Upright Bike",
"Recumbent Bike"
]
},
{
"name": "Stair Climber",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Glutes, quads, heart and lungs",
"howTo": "Step at a steady pace without leaning heavily on the rails. Push through your whole foot on each step. Log your time, level and effort from 1 to 10.",
"alsoCalled": [
"Stair Climber / Stairmaster"
],
"alternatives": [
"Treadmill",
"Bike (Stationary)",
"Incline Treadmill Walk"
],
"popular": true
},
{
"name": "Suitcase Carry",
"category": "Cardio",
"equipment": "DB",
"type": "strength",
"muscles": "Obliques, grip",
"howTo": "Hold one heavy dumbbell or kettlebell at your side. Walk without leaning towards the weight. Switch hands each length.",
"alternatives": [
"Loaded Carry",
"Farmer's Carry (Heavy)",
"Farmer's Carry",
"Overhead Carry",
"Yoke Carry"
],
"uses": 3
},
{
"name": "Swing Kicks",
"category": "Cardio",
"equipment": "BW",
"type": "strength",
"muscles": "Legs, hips, power",
"howTo": "Stand beside a low object such as a chair or step. Swing one leg up and over it in an arc, like a standing roundhouse kick, then swing it back. Keep your chest up and alternate legs. For exact form, follow the P90X video.",
"uses": 2
},
{
"name": "Treadmill",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Choose a speed and incline that suits today's session, walking, jogging or running. Start easy for a few minutes before building up. Log your time, incline and how hard it felt from 1 to 10.",
"alternatives": [
"Bike (Stationary)",
"Rowing Machine",
"Stair Climber",
"Treadmill Jog",
"Incline Treadmill Walk",
"Treadmill Run"
]
},
{
"name": "Treadmill Jog",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Jog at a steady, comfortable pace where you can still say a few words. Land lightly under your hips with short, quick steps. Log your time, incline and how hard it felt from 1 to 10.",
"alternatives": [
"Incline Treadmill Walk",
"Treadmill",
"Treadmill Run",
"Treadmill Walk"
],
"uses": 2
},
{
"name": "Treadmill Run",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Warm up with a few minutes of walking or jogging, then run at your target pace. Keep your posture tall and your steps light. Log your time, incline and how hard it felt from 1 to 10.",
"alternatives": [
"Treadmill Jog",
"Incline Treadmill Walk",
"Treadmill",
"Treadmill Walk"
],
"popular": true
},
{
"name": "Treadmill Walk",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, legs",
"howTo": "Walk at a brisk pace you could keep up while talking. Stand tall and let your arms swing naturally rather than holding the rails. Log your time, incline and how hard it felt from 1 to 10.",
"alternatives": [
"Treadmill Jog",
"Incline Treadmill Walk",
"Treadmill",
"Treadmill Run"
],
"popular": true
},
{
"name": "Upright Bike",
"category": "Cardio",
"equipment": null,
"type": "cardio",
"muscles": "Heart and lungs, quads",
"howTo": "Adjust the seat to hip height when standing beside it. Pedal at a steady rhythm, adding resistance to make it harder. Log your time, resistance and effort from 1 to 10.",
"alternatives": [
"Bike (Stationary)",
"Spin Bike",
"Recumbent Bike"
]
},
{
"name": "Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, balance, core",
"howTo": "A session of yoga poses and breathing at your own level. Move into each pose without forcing it. Log the session length.",
"alternatives": [
"Hot Yoga",
"Pilates",
"Active Recovery"
],
"popular": true
},
{
"name": "Yoke Carry",
"category": "Cardio",
"equipment": "MCH",
"type": "strength",
"muscles": "Whole body, core",
"howTo": "Get under the yoke with it across your upper back, as for a squat. Stand it up and walk with short, quick steps. Log the weight and lengths as reps.",
"alternatives": [
"Loaded Carry",
"Suitcase Carry",
"Farmer's Carry (Heavy)",
"Farmer's Carry",
"Overhead Carry"
]
},
{
"name": "Barbell Bench Press",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Lie on the bench with your eyes under the bar, feet flat and shoulder blades squeezed together. Lower the bar to your mid-chest with elbows at about 45 degrees, then press it back up over your shoulders. Keep your hips on the bench, and use a spotter or safety arms for heavy sets.",
"alsoCalled": [
"Barbell Bench Press (Medium Grip)"
],
"alternatives": [
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press"
],
"uses": 2,
"popular": true
},
{
"name": "Cable / Pec Fly",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Chest",
"howTo": "Use either the cable fly or the pec deck machine. Bring your hands together in front of your chest with soft elbows, squeezing at the middle. Return slowly to a comfortable stretch.",
"alternatives": [
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)",
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly"
],
"uses": 1
},
{
"name": "Cable Chest Fly (High to Low)",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Lower and mid chest",
"howTo": "Set the pulleys high and hold a handle in each hand with a slight bend in your elbows. Sweep your hands down and together in front of your hips, squeezing your chest. Return slowly to a stretch, keeping the elbow bend the same.",
"alsoCalled": [
"Cable Fly (High to Low)",
"Cable Flyes (High to Low)"
],
"alternatives": [
"Cable Flyes (Straight)",
"Cable Chest Fly (Low to High)",
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly",
"Single-Arm Cable Chest Fly"
],
"uses": 2,
"popular": true
},
{
"name": "Cable Chest Fly (Low to High)",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Upper chest",
"howTo": "Set the pulleys low and hold a handle in each hand with soft elbows. Sweep your hands up and together to chin height. Lower slowly back to a stretch.",
"alsoCalled": [
"Cable Flyes (Low to High)"
],
"alternatives": [
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly",
"Single-Arm Cable Chest Fly"
],
"uses": 1
},
{
"name": "Cable Chest Press",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Stand between two cables set at chest height, one handle in each hand, with a split stance. Press the handles forward until your arms are nearly straight. Return slowly, feeling a stretch across your chest.",
"alternatives": [
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press",
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press"
]
},
{
"name": "Cable Flyes (Straight)",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Mid chest",
"howTo": "Set the pulleys at shoulder height and stand in a split stance holding a handle in each hand. Bring your hands together in front of your chest in a wide arc, elbows slightly bent. Return slowly until you feel a stretch.",
"alternatives": [
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)",
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly",
"Single-Arm Cable Chest Fly"
],
"uses": 1
},
{
"name": "Chest Press Machine",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Adjust the seat so the handles line up with your mid-chest. Press the handles forward until your arms are nearly straight, then return slowly. Keep your back against the pad and shoulders down.",
"alsoCalled": [
"Chest Press (Machine)",
"Machine Chest Press"
],
"alternatives": [
"Barbell Bench Press",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press"
],
"uses": 4,
"popular": true
},
{
"name": "Close-Grip Bench Press (Chest Bias)",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Grip the bar about shoulder-width apart, a little closer than your normal bench. Lower it to your lower chest with elbows tucked at about 45 degrees, then press up. Keep your wrists stacked over your elbows.",
"alternatives": [
"Barbell Bench Press",
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Decline Barbell Bench Press",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Lower chest, triceps",
"howTo": "Hook your legs securely on a decline bench and unrack the bar over your chest. Lower it to your lower chest, then press back up. Use a spotter, as the bar is harder to re-rack from this angle.",
"alternatives": [
"Barbell Bench Press",
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Decline Dumbbell Bench Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Lower chest, triceps",
"howTo": "Secure your legs on a decline bench with a dumbbell in each hand. Press the weights up over your lower chest, then lower them slowly to your sides. Keep the movement controlled.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Decline Dumbbell Fly",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Lower chest",
"howTo": "Lie on a decline bench with your legs secured and dumbbells above your chest. Lower them out to the sides in a wide arc with soft elbows. Squeeze them back together over your chest.",
"alternatives": [
"Floor Flys",
"Incline Dumbbell Fly",
"Wide Fly Push-Ups",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)"
]
},
{
"name": "Decline Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Lower chest, triceps",
"howTo": "Lie on a decline bench with your legs secured, holding dumbbells or a bar. Press the weight up over your lower chest and lower it slowly. Keep your back on the bench.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Decline Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Put your feet on a bench and your hands on the floor, slightly wider than your shoulders. Lower your chest towards the floor with your body straight. Push back up.",
"alsoCalled": [
"Decline Push-Ups"
],
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups",
"Military Push-Ups"
],
"uses": 1
},
{
"name": "Deficit Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Place your hands on two plates or push-up handles so your chest can go lower than your hands. Lower slowly into the stretch, then push back up. Keep your body straight.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Diamond Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps, inner chest",
"howTo": "Put your hands together under your chest with thumbs and index fingers forming a diamond. Lower your chest to your hands, keeping your elbows close. Push back up.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"One-Arm Push-Ups",
"Military Push-Ups"
],
"uses": 1
},
{
"name": "Dips (Chest Focus)",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Lower chest, triceps, front delts",
"howTo": "Support yourself on parallel bars and lean your torso forward. Lower until your shoulders are just below your elbows, then press back up. Keep the lean throughout to focus on your chest.",
"alsoCalled": [
"Dips (Chest Variation)"
],
"uses": 1,
"popular": true
},
{
"name": "Dive-Bomber Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, shoulders, triceps",
"howTo": "Start in a pike with hips high and hands wide. Swoop your chest down close to the floor and forward between your hands into an upward-facing position. Reverse the movement back to the pike.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Dumbbell Bench Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Lie on a flat bench with a dumbbell in each hand over your chest. Lower the weights to the sides of your chest with elbows at about 45 degrees, then press them back up until they nearly touch. Keep your feet planted and shoulder blades squeezed.",
"alsoCalled": [
"Flat Dumbbell Press"
],
"alternatives": [
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press"
],
"uses": 4,
"popular": true
},
{
"name": "Dumbbell Fly",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest",
"howTo": "Lie on a flat bench with dumbbells held above your chest, palms facing and elbows slightly bent. Lower the weights out to the sides in a wide arc until you feel a stretch. Bring them back together over your chest using the same arc.",
"alternatives": [
"Floor Flys",
"Incline Dumbbell Fly",
"Wide Fly Push-Ups",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)"
]
},
{
"name": "Flat Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Lie on a flat bench and press dumbbells or a barbell up over your chest. Lower slowly to chest level with elbows at about 45 degrees. Press back up without bouncing.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Floor Flys",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest",
"howTo": "Lie on the floor with knees bent and dumbbells above your chest, palms facing in. Lower your arms out to the sides until your upper arms touch the floor. Squeeze them back up together.",
"alternatives": [
"Incline Dumbbell Fly",
"Wide Fly Push-Ups",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)",
"Dumbbell Fly"
],
"uses": 1
},
{
"name": "Floor Press - Barbell",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Lie on the floor under a racked bar with knees bent. Lower the bar until your upper arms touch the floor, pause, then press back up. The floor limits the range, which is easier on the shoulders.",
"alternatives": [
"Barbell Bench Press",
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Floor Press - Dumbbell",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Lie on the floor with knees bent and a dumbbell in each hand. Lower until your upper arms touch the floor, pause, then press up. Keep your elbows at about 45 degrees.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Guillotine Press",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Upper chest, front delts",
"howTo": "Use a light bar and lower it towards your neck with your elbows flared wide. Stop a few inches above your neck and press back up. Always use a spotter or safety arms and keep the weight light.",
"alternatives": [
"Barbell Bench Press",
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "High-to-Low Cable Chest Press",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Lower chest, triceps",
"howTo": "Set the cables above shoulder height and stand in a split stance between them. Press down and forward until your hands meet in front of your lower chest. Return slowly.",
"alternatives": [
"Low-to-High Cable Chest Press",
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press"
],
"uses": 1
},
{
"name": "Incline Barbell Bench Press",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Set the bench to about 30 degrees and lie with your eyes under the bar. Lower the bar to your upper chest, then press it back up over your shoulders. Keep your shoulder blades pinned back and your feet planted.",
"alsoCalled": [
"Incline Bench Press"
],
"alternatives": [
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press"
],
"uses": 4,
"popular": true
},
{
"name": "Incline Chest Press Machine",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Upper chest, front delts",
"howTo": "Set the seat so the handles start at upper-chest height. Press up and forward until your arms are nearly straight, then return slowly. Keep your shoulder blades against the pad.",
"alternatives": [
"Chest Press Machine",
"Barbell Bench Press",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Incline Dumbbell Fly",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Upper chest",
"howTo": "Lie on a bench set to about 30 degrees with dumbbells above your chest, elbows slightly bent. Open your arms out wide until you feel a stretch across your chest. Bring the weights back together in the same arc.",
"alsoCalled": [
"Incline Chest Fly (DB)",
"Incline DB Chest Fly"
],
"alternatives": [
"Floor Flys",
"Wide Fly Push-Ups",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)",
"Dumbbell Fly"
],
"uses": 1
},
{
"name": "Incline Dumbbell Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Set the bench to about 30 degrees and hold a dumbbell in each hand at shoulder height. Press the weights up over your upper chest, then lower them slowly to the sides of your chest. Keep your back on the bench and your wrists straight.",
"alsoCalled": [
"Incline Dumbbell Bench Press",
"Incline Dumbbell Chest Press"
],
"alternatives": [
"Dumbbell Bench Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press"
],
"uses": 5,
"popular": true
},
{
"name": "Incline Machine or Smith Incline",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Use an incline chest press machine or an incline bench under the Smith bar. Lower the handles or bar to your upper chest with control, then press up. Keep your shoulder blades pinned back.",
"uses": 1
},
{
"name": "Incline Press (Barbell or Dumbbell)",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Use a barbell or dumbbells on a bench set to about 30 degrees. Lower the weight to your upper chest with control, then press back up. Keep your shoulder blades back and feet planted.",
"alsoCalled": [
"Incline Press",
"Incline Barbell or Dumbbell Press",
"Incline Press (Dumbbell or Barbell)"
],
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
],
"uses": 1
},
{
"name": "Incline Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Place your hands on a bench or box with your body straight. Lower your chest to the edge, then push back up. A good way to build up to full push-ups.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Isometric Push-Up Hold",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Lower into the bottom half of a push-up and hold still with your body straight. Breathe steadily for the time set. Log the seconds held as reps.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Low-to-High Cable Chest Press",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Upper chest, front delts",
"howTo": "Set the cables low and stand in a split stance between them. Press up and forward until your hands meet in front of your upper chest. Return slowly.",
"alternatives": [
"High-to-Low Cable Chest Press",
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press"
],
"uses": 1
},
{
"name": "Medicine-Ball Chest Throw",
"category": "Chest",
"equipment": "MB",
"type": "strength",
"muscles": "Chest, triceps, power",
"howTo": "Hold a medicine ball at your chest facing a wall or a partner. Explosively push it forward from your chest, then catch it on the rebound. Reset your stance between throws.",
"uses": 3
},
{
"name": "Military Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Triceps, chest",
"howTo": "Place your hands under your shoulders and keep your elbows tight to your sides. Lower your chest to the floor and push back up. Keep your body straight throughout.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Neutral-Grip Dumbbell Bench Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Lie on a flat bench holding dumbbells with palms facing each other. Lower them to the sides of your chest with elbows close, then press back up. This grip is often easier on the shoulders.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "One-Arm Balance Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Do a push-up, then at the top lift one arm and the opposite leg and hold your balance briefly. Return to the push-up position and repeat, alternating sides. Keep your hips level. For exact form, follow the P90X video.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "One-Arm Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Spread your feet wide and place one hand under your chest, the other behind your back. Lower slowly, keeping your hips square, then push back up. Use a knee or an incline to make it easier.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"Military Push-Ups"
],
"uses": 1
},
{
"name": "Pec Deck",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Chest, front delts",
"howTo": "Sit with your back flat against the pad and the handles level with your chest. Bring the handles together in front of you, squeezing your chest. Open back up slowly without letting the weights touch.",
"alsoCalled": [
"Pec Deck / Chest Fly Machine",
"Pec Deck / Machine Flyes"
],
"uses": 1,
"popular": true
},
{
"name": "Planche Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Shoulders, chest, triceps",
"howTo": "Place your hands beside your hips and lean your shoulders forward past your hands. Lower and push up while keeping the forward lean. An advanced move; start with your feet on the floor.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Plange Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, shoulders, triceps",
"howTo": "Place your hands lower than normal, beside your waist, with fingers pointing out to the sides. Lower your chest towards the floor with your body straight, then push back up. This puts extra load on your shoulders. For exact form, follow the P90X video.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Diamond Push-Ups",
"One-Arm Push-Ups",
"Military Push-Ups"
],
"uses": 1
},
{
"name": "Plyo Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, power",
"howTo": "Lower into a push-up, then push up explosively so your hands leave the floor, clapping if you can. Land softly with bent elbows. Keep your body straight.",
"alsoCalled": [
"Clap or Plyo Push-Ups",
"Plyo Push-Ups"
],
"alternatives": [
"Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups",
"Military Push-Ups"
],
"uses": 1
},
{
"name": "Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Place your hands just wider than your shoulders and keep your body straight from head to heels. Lower your chest to just above the floor with elbows at about 45 degrees. Push back up without letting your hips sag.",
"alsoCalled": [
"Standard Push-Ups",
"Push-Ups"
],
"alternatives": [
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups",
"Military Push-Ups"
],
"uses": 2,
"popular": true
},
{
"name": "Resistance Band Chest Fly",
"category": "Chest",
"equipment": "BND",
"type": "strength",
"muscles": "Chest",
"howTo": "Anchor a band behind you at chest height and hold an end in each hand with arms out wide. Bring your hands together in front of your chest with soft elbows. Return slowly.",
"alternatives": [
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)"
]
},
{
"name": "Resistance Band Chest Press",
"category": "Chest",
"equipment": "BND",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Anchor the band behind you at chest height or wrap it round your back. Press both handles forward until your arms are straight. Return slowly against the band.",
"alternatives": [
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Resistance Band Incline Chest Press",
"category": "Chest",
"equipment": "BND",
"type": "strength",
"muscles": "Upper chest, front delts",
"howTo": "Anchor the band low behind you. Press the handles up and forward to about eye level. Return slowly to your chest.",
"alternatives": [
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Ring Fly",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, core",
"howTo": "Hold gymnastic rings or straps in a push-up position with your body straight. Let your arms open out wide with a slight elbow bend, lowering your chest. Squeeze your hands back together; walk your feet back to make it harder.",
"alternatives": [
"Wide Fly Push-Ups",
"Floor Flys",
"Incline Dumbbell Fly",
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)"
]
},
{
"name": "Ring Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Hold rings set a few inches off the floor in a push-up position. Lower your chest between the rings while keeping them steady. Push back up, turning your hands out slightly at the top.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Side-to-Side Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Do a push-up, then walk your hands and feet a step to the side and do another. Keep moving side to side between reps. Keep your body straight throughout. For exact form, follow the P90X video.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Single-Arm Cable Chest Fly",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Chest",
"howTo": "Stand side-on to a cable set at chest height and hold the handle with a soft elbow. Sweep it across your body to the middle of your chest. Return slowly and finish all reps before switching sides.",
"alternatives": [
"Cable Flyes (Straight)",
"Cable Chest Fly (High to Low)",
"Cable Chest Fly (Low to High)",
"Floor Flys",
"Wide Fly Push-Ups",
"Incline Dumbbell Fly"
]
},
{
"name": "Single-Arm Cable Chest Press",
"category": "Chest",
"equipment": "CBL",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Stand facing away from a cable at chest height with one handle. Press it forward without letting your torso twist. Finish all reps before switching sides.",
"alternatives": [
"High-to-Low Cable Chest Press",
"Low-to-High Cable Chest Press",
"Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press"
]
},
{
"name": "Single-Arm Dumbbell Bench Press",
"category": "Chest",
"equipment": "DB",
"type": "strength",
"muscles": "Chest, triceps, core",
"howTo": "Lie on a flat bench holding one dumbbell, other hand on your stomach. Press it up and lower it slowly, keeping your hips and shoulders level. Finish all reps before switching sides.",
"alternatives": [
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Barbell Bench Press",
"Chest Press Machine",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Slow-Motion 3-in-1 Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Lower very slowly into a push-up and push up slowly, changing your hand width between three positions as you go. Keep the movement under full control. Each slow rep counts as one. For exact form, follow the P90X video.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Smith Machine Bench Press",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Chest, front delts, triceps",
"howTo": "Lie on a flat bench under the Smith bar so it lines up with your mid-chest. Unhook the bar, lower it to your chest and press back up. Set the safety stops just above chest height.",
"alternatives": [
"Chest Press Machine",
"Barbell Bench Press",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Smith Machine Decline Bench Press",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Lower chest, triceps",
"howTo": "Position a decline bench under the Smith bar so it lines up with your lower chest. Lower the bar slowly and press back up. Set the safety stops before you start.",
"alternatives": [
"Chest Press Machine",
"Barbell Bench Press",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Smith Machine Incline Bench Press",
"category": "Chest",
"equipment": "MCH",
"type": "strength",
"muscles": "Upper chest, front delts, triceps",
"howTo": "Set an incline bench under the Smith bar so it meets your upper chest. Lower the bar with control and press back up. Keep your shoulder blades pinned back.",
"alternatives": [
"Chest Press Machine",
"Barbell Bench Press",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"Incline Barbell Bench Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Spoto Press",
"category": "Chest",
"equipment": "BB",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Bench press as normal, but stop the bar about an inch above your chest and hold it there for a second. Press back up without bouncing. Use less weight than your usual bench.",
"alternatives": [
"Barbell Bench Press",
"Incline Barbell Bench Press",
"Chest Press Machine",
"Dumbbell Bench Press",
"Incline Dumbbell Press",
"High-to-Low Cable Chest Press"
]
},
{
"name": "Two-Switch Speed Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps, power",
"howTo": "Do push-ups with one hand on a block or book, then switch it to the other hand between reps. Move quickly but keep your body straight. Go back and forth for the set. For exact form, follow the P90X video.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Weighted Push-Up",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest, triceps",
"howTo": "Have a partner place a plate on your upper back, or wear a weighted vest. Do push-ups with your body straight and full range. Log the added weight.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
]
},
{
"name": "Wide Fly Push-Ups",
"category": "Chest",
"equipment": "BW",
"type": "strength",
"muscles": "Chest",
"howTo": "Place your hands much wider than your shoulders. Lower your chest towards the floor, feeling the stretch across your chest. Push back up with your body straight.",
"alternatives": [
"Push-Up",
"Plyo Push-Up",
"Decline Push-Up",
"Plange Push-Ups",
"Diamond Push-Ups",
"One-Arm Push-Ups"
],
"uses": 1
},
{
"name": "Ab Wheel Rollout",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, lats",
"howTo": "Kneel holding the ab wheel under your shoulders. Roll it forward as far as you can without your lower back sagging. Pull it back using your abs.",
"alsoCalled": [
"Ab-Wheel Rollout"
],
"uses": 3,
"popular": true
},
{
"name": "Abs (Repeat Day 3 Circuit)",
"category": "Core",
"equipment": "BW",
"type": "session",
"muscles": "Abs, obliques",
"howTo": "Repeat the ab circuit from Day 3 of this program. Move through each exercise with little rest. Log the rounds completed as reps.",
"uses": 1
},
{
"name": "Bicycle",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, abs",
"howTo": "Lie on your back with hands lightly by your head. Pedal your legs while twisting to bring each elbow towards the opposite knee. Keep it slow and controlled.",
"uses": 2
},
{
"name": "Bicycle Crunch",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, abs",
"howTo": "Lie on your back with hands by your head and knees lifted. Bring one elbow towards the opposite knee as you straighten the other leg. Alternate sides in a slow pedalling motion.",
"alternatives": [
"Crunchy Frog",
"In-and-Out Crunches",
"Cable Crunch",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch"
],
"popular": true
},
{
"name": "Bird Dog",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower back, glutes, core",
"howTo": "On all fours, reach one arm forward and the opposite leg back until both are level with your body. Hold for a second without letting your hips rotate. Return and switch sides."
},
{
"name": "Cable Crunch",
"category": "Core",
"equipment": "CBL",
"type": "strength",
"muscles": "Abs",
"howTo": "Kneel facing a high cable, holding a rope beside your head. Curl your chest down towards your knees by rounding your spine. Return slowly; keep your hips still.",
"alternatives": [
"Crunchy Frog",
"In-and-Out Crunches",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch",
"Bicycle Crunch"
],
"uses": 4,
"popular": true
},
{
"name": "Cable Woodchop",
"category": "Core",
"equipment": "CBL",
"type": "strength",
"muscles": "Obliques, core",
"howTo": "Stand side-on to a cable set high, holding the handle with both hands. Pull it down and across your body to the opposite hip, rotating through your torso. Return slowly and switch sides.",
"alsoCalled": [
"Woodchopper - Cable",
"Cable Woodchoppers"
],
"alternatives": [
"Resistance Band Woodchopper"
],
"uses": 2
},
{
"name": "Cable Woodchoppers or Weighted Decline Sit-Ups",
"category": "Core",
"equipment": "CBL",
"type": "strength",
"muscles": "Obliques, abs",
"howTo": "Do cable woodchops, or decline sit-ups holding a plate at your chest. Keep each rep controlled. Log which you did in your notes.",
"alternatives": [
"Cable Woodchop",
"Resistance Band Woodchopper"
]
},
{
"name": "Captain's Chair Leg Raise",
"category": "Core",
"equipment": "MCH",
"type": "strength",
"muscles": "Lower abs, hip flexors",
"howTo": "Rest your forearms on the pads of the captain's chair with your back against the pad. Raise your knees or straight legs up to hip height or higher. Lower slowly.",
"alternatives": [
"Lying Leg Raise",
"Hanging Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise"
]
},
{
"name": "Copenhagen Plank",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Inner thighs, obliques",
"howTo": "Lie on your side with your top foot or knee resting on a bench and your forearm on the floor. Lift your hips so your body is straight, with your bottom leg hanging free. Hold, then switch sides.",
"alternatives": [
"Plank Twist",
"Side Plank Reach-Throughs",
"Plank",
"Side Plank",
"Weighted Plank",
"Side Plank with Reach"
]
},
{
"name": "Crunch",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Upper abs",
"howTo": "Lie on your back with knees bent and hands lightly by your head. Curl your shoulders off the floor towards your hips. Lower slowly without pulling on your neck.",
"alternatives": [
"Crunchy Frog",
"In-and-Out Crunches",
"Cable Crunch",
"Weighted Crunch Reach",
"Reverse Crunch",
"Bicycle Crunch"
],
"popular": true
},
{
"name": "Crunchy Frog",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors",
"howTo": "Sit balanced on your bum with your hands and feet off the floor. Pull your knees in to your chest and wrap your arms around them, then extend your legs out straight with your arms out wide. Keep your hands and feet off the floor throughout. For exact form, follow the P90X video.",
"alternatives": [
"In-and-Out Crunches",
"Cable Crunch",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch",
"Bicycle Crunch"
],
"uses": 2
},
{
"name": "Dead Bug",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Deep core, abs",
"howTo": "Lie on your back, arms pointing at the ceiling and knees bent at 90 degrees over your hips. Press your lower back into the floor, then slowly lower your opposite arm and leg until they hover just above it. Return and switch sides, keeping your lower back flat throughout.",
"alsoCalled": [
"Dead Bugs"
],
"uses": 2,
"popular": true
},
{
"name": "Dragon Flag",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, whole core",
"howTo": "Lie on a bench gripping it behind your head. Lift your whole body up in a straight line, resting on your upper back, then lower slowly. An advanced move; start with bent knees."
},
{
"name": "Extra Set of Leg Raise or Cable Crunch",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs",
"howTo": "Finish with one extra set of either leg raises or cable crunches. Use full, controlled reps. Stop when your form starts to slip.",
"alternatives": [
"Crunchy Frog",
"Lying Leg Raise",
"Hanging Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise",
"In-and-Out Crunches"
],
"uses": 1
},
{
"name": "Fifer Scissors",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Lie on your back with shoulders lifted and legs straight. Raise one leg up while the other hovers just off the floor, then switch in a scissor motion. Keep your lower back down.",
"uses": 2
},
{
"name": "Hanging Knee Raise",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs, hip flexors",
"howTo": "Hang from a bar with straight arms. Bring your knees up towards your chest, curling your pelvis up at the top. Lower slowly without swinging.",
"alternatives": [
"Lying Leg Raise",
"Hanging Leg Raise",
"Hip Rock ’n’ Raise",
"Captain's Chair Leg Raise"
],
"uses": 1
},
{
"name": "Hanging Knee Raise / Hanging Leg Raise",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs, hip flexors",
"howTo": "Hang from a bar and do knee raises, or straight-leg raises if you can keep good form. Lift without swinging and lower slowly. Log the version you did in your notes.",
"alternatives": [
"Lying Leg Raise",
"Hanging Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise",
"Captain's Chair Leg Raise"
],
"uses": 1
},
{
"name": "Hanging Leg Raise",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs, hip flexors",
"howTo": "Hang from a bar with straight arms. Raise your legs as high as you can, keeping them straight, then lower slowly without swinging. Bend your knees to make it easier.",
"alsoCalled": [
"Hanging Leg Raises"
],
"alternatives": [
"Lying Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise",
"Captain's Chair Leg Raise"
],
"uses": 4,
"popular": true
},
{
"name": "Heel Touches",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques",
"howTo": "Lie on your back with knees bent and shoulders lifted. Reach down to tap one heel, then the other. Keep your shoulders off the floor throughout.",
"uses": 1
},
{
"name": "Hip Rock ’n’ Raise",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Lie on your back with legs raised straight up. Rock your hips off the floor, then lower, raising your legs higher with each lift. Move slowly. For exact form, follow the P90X video.",
"alternatives": [
"Lying Leg Raise",
"Hanging Leg Raise",
"Hanging Knee Raise",
"Captain's Chair Leg Raise"
],
"uses": 2
},
{
"name": "Hollow Body Hold",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, deep core",
"howTo": "Lie on your back and press your lower back into the floor. Lift your arms, shoulders and straight legs just off the floor into a shallow banana shape. Hold without letting your lower back lift."
},
{
"name": "In & Outs",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Sit leaning back on your hands with legs out straight. Bring your knees in towards your chest as your body comes forward, then extend back out. Keep your feet off the floor.",
"uses": 2
},
{
"name": "In-and-Out Crunches",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Sit on the floor leaning back on your hands, legs extended and lifted. Pull your knees in towards your chest, then push them back out. Keep your feet off the floor.",
"alternatives": [
"Crunchy Frog",
"Cable Crunch",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch",
"Bicycle Crunch"
],
"uses": 1
},
{
"name": "Knee Raises + In-and-Out Crunches",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Do a set of hanging or captain's chair knee raises, then go straight into in-and-out crunches. Keep both slow and controlled. Rest after the pair.",
"alternatives": [
"Crunchy Frog",
"Lying Leg Raise",
"Hanging Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise",
"In-and-Out Crunches"
]
},
{
"name": "L-Sit Hold",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors, triceps",
"howTo": "Support yourself on parallel bars or the floor with straight arms. Lift your straight legs in front of you to hip height and hold. Bend your knees to make it easier."
},
{
"name": "LP Core Circuit",
"category": "Core",
"equipment": "BW",
"type": "session",
"muscles": "Abs, obliques, deep core",
"howTo": "Work through your core circuit, moving from one exercise to the next with little rest. Keep every rep controlled rather than fast. Log the number of rounds as reps.",
"alternatives": [
"Reverse Crunch",
"Side Plank Reach-Throughs"
]
},
{
"name": "Leg Climbs",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs",
"howTo": "Lie on your back with one leg raised straight up. Climb your hands up the raised leg, curling your shoulders off the floor, then climb back down. Switch legs halfway through.",
"uses": 2
},
{
"name": "Lying Leg Raise",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs, hip flexors",
"howTo": "Lie on your back with legs straight and hands under your hips. Raise your legs up to vertical, then lower slowly until they hover just above the floor. Keep your lower back pressed down.",
"alsoCalled": [
"Leg Raise"
],
"alternatives": [
"Hanging Leg Raise",
"Hanging Knee Raise",
"Hip Rock ’n’ Raise",
"Captain's Chair Leg Raise"
],
"uses": 1
},
{
"name": "Mason Twist",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques",
"howTo": "Sit with knees bent and feet lifted, hands clasped. Twist to touch the floor beside one hip, then the other. Keep your feet off the floor.",
"alternatives": [
"Plank Twist",
"Weighted Russian Twist",
"Russian Twist"
],
"uses": 2
},
{
"name": "Mountain Climbers",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Core, shoulders, cardio",
"howTo": "Start in a high plank. Drive one knee towards your chest, then switch legs quickly. Keep your hips level and your back flat.",
"uses": 1
},
{
"name": "Oblique V-Ups",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques",
"howTo": "Lie on your side with legs stacked and straight. Lift your legs and upper body together towards each other. Lower and finish all reps before switching sides.",
"uses": 2
},
{
"name": "Pallof Press",
"category": "Core",
"equipment": "CBL",
"type": "strength",
"muscles": "Deep core, obliques",
"howTo": "Stand side-on to a cable set at chest height, holding the handle at your chest with both hands. Press it straight out in front of you and hold, resisting the pull to twist. Bring it back slowly and switch sides after your reps.",
"alternatives": [
"Resistance Band Pallof Press"
],
"uses": 4,
"popular": true
},
{
"name": "Plank",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, deep core, shoulders",
"howTo": "Rest on your forearms and toes with elbows under your shoulders. Keep a straight line from head to heels by squeezing your glutes and bracing your stomach. Breathe steadily, and stop if your hips start to sag; log the seconds as reps.",
"alternatives": [
"Plank Twist",
"Side Plank Reach-Throughs",
"Side Plank",
"Weighted Plank",
"Copenhagen Plank",
"Side Plank with Reach"
],
"popular": true
},
{
"name": "Plank Twist",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, abs",
"howTo": "Hold a forearm plank and slowly rotate your hips to tap one side towards the floor. Return to centre and rotate to the other side. Keep your shoulders over your elbows.",
"alternatives": [
"Mason Twist",
"Side Plank Reach-Throughs",
"Weighted Russian Twist",
"Plank",
"Side Plank",
"Russian Twist"
],
"uses": 1
},
{
"name": "Pulse-Ups",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Lie on your back with your legs straight up towards the ceiling. Push your feet up, lifting your hips a few inches off the floor. Lower slowly.",
"uses": 2
},
{
"name": "Resistance Band Crunch",
"category": "Core",
"equipment": "BND",
"type": "strength",
"muscles": "Abs",
"howTo": "Kneel with a band anchored high behind you, holding the ends by your head. Crunch down, rounding your spine. Return slowly.",
"alternatives": [
"Cable Crunch",
"Crunchy Frog",
"In-and-Out Crunches",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch"
]
},
{
"name": "Resistance Band Pallof Press",
"category": "Core",
"equipment": "BND",
"type": "strength",
"muscles": "Deep core, obliques",
"howTo": "Anchor a band at chest height and stand side-on to it. Press the band straight out from your chest and hold without twisting. Return and switch sides.",
"alternatives": [
"Pallof Press"
]
},
{
"name": "Resistance Band Woodchopper",
"category": "Core",
"equipment": "BND",
"type": "strength",
"muscles": "Obliques",
"howTo": "Anchor a band high and stand side-on to it. Pull it down and across your body, rotating your torso. Return slowly and switch sides.",
"alternatives": [
"Cable Woodchop"
]
},
{
"name": "Reverse Crunch",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower abs",
"howTo": "Lie on your back with knees bent over your hips. Curl your hips off the floor, bringing your knees towards your chest. Lower slowly without swinging.",
"alsoCalled": [
"Reverse Crunches"
],
"alternatives": [
"LP Core Circuit",
"Knee Raises + In-and-Out Crunches",
"Crunchy Frog",
"In-and-Out Crunches",
"Cable Crunch",
"Weighted Crunch Reach"
]
},
{
"name": "Rotational Medicine-Ball Throw",
"category": "Core",
"equipment": "MB",
"type": "strength",
"muscles": "Obliques, hips, power",
"howTo": "Stand side-on to a wall holding a medicine ball at your hip. Rotate from your hips and throw it explosively into the wall, catching it on the rebound. Finish your reps, then switch sides.",
"uses": 3
},
{
"name": "Russian Twist",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques",
"howTo": "Sit with knees bent and lean back slightly, feet on the floor or lifted. Rotate your torso to touch the floor beside one hip, then the other. Move with control.",
"alternatives": [
"Plank Twist",
"Mason Twist",
"Weighted Russian Twist"
],
"popular": true
},
{
"name": "Side Plank",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, deep core",
"howTo": "Lie on your side resting on one forearm, elbow under your shoulder and feet stacked. Lift your hips until your body is straight from head to feet. Hold, then switch sides; log the seconds as reps.",
"alternatives": [
"Plank Twist",
"Side Plank Reach-Throughs",
"Plank",
"Weighted Plank",
"Copenhagen Plank",
"Side Plank with Reach"
],
"popular": true
},
{
"name": "Side Plank Reach-Throughs",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, core stabilisers",
"howTo": "Hold a strong side plank on your forearm. Reach your top arm under your body and through, rotating your torso, then open back up. Keep your hips lifted throughout.",
"alternatives": [
"Weighted Russian Twist",
"Knee Raises + In-and-Out Crunches",
"Plank Twist",
"Plank",
"Side Plank",
"Weighted Plank"
],
"uses": 1
},
{
"name": "Side Plank with Reach",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Obliques, shoulders",
"howTo": "Hold a side plank with your top arm reaching to the ceiling. Sweep that arm under your body, rotating your chest towards the floor, then back up. Finish all reps before switching sides.",
"alternatives": [
"Plank Twist",
"Side Plank Reach-Throughs",
"Plank",
"Side Plank",
"Weighted Plank",
"Copenhagen Plank"
]
},
{
"name": "Sit-Up (Weighted or Bodyweight)",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors",
"howTo": "Lie on your back with knees bent and feet anchored. Sit all the way up, holding a plate at your chest to make it harder. Lower slowly."
},
{
"name": "Stability Ball Crunch",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs",
"howTo": "Lie with your lower back on a stability ball and feet planted wide. Curl your chest up, then lower back over the ball for a stretch. Move slowly.",
"alternatives": [
"Crunchy Frog",
"In-and-Out Crunches",
"Cable Crunch",
"Weighted Crunch Reach",
"Crunch",
"Reverse Crunch"
]
},
{
"name": "Superman",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Lower back, glutes",
"howTo": "Lie face down with arms stretched overhead. Lift your arms, chest and legs off the floor together and hold briefly. Lower slowly.",
"uses": 1
},
{
"name": "Swiss Ball Rollout",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs",
"howTo": "Kneel with your forearms on a stability ball. Roll the ball forward, extending your body, then pull it back with your abs. Keep your back flat."
},
{
"name": "Toes-to-Bar",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, lats, grip",
"howTo": "Hang from a bar and lift your straight legs until your toes touch the bar. Lower with control. Keep any swing to a minimum."
},
{
"name": "V-Sit",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors",
"howTo": "Sit and lean back with your legs raised and straight, so your body forms a V. Hold with your arms reaching forward and your chest lifted. Log the seconds held as reps.",
"uses": 1
},
{
"name": "V-Up",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors",
"howTo": "Lie flat with arms overhead. Lift your straight legs and upper body at the same time, reaching your hands to your feet. Lower slowly."
},
{
"name": "V-Up Roll-Up",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs",
"howTo": "Lie flat with arms overhead. Roll up slowly into a seated V with legs raised, reaching for your toes. Roll back down one vertebra at a time. For exact form, follow the P90X video.",
"uses": 2
},
{
"name": "Weighted Crunch Reach",
"category": "Core",
"equipment": "DB",
"type": "strength",
"muscles": "Upper abs",
"howTo": "Lie on your back with knees bent, holding a light dumbbell or plate with straight arms above your chest. Crunch up, reaching the weight towards the ceiling. Lower slowly.",
"alternatives": [
"Cable Crunch",
"Crunchy Frog",
"In-and-Out Crunches",
"Crunch",
"Reverse Crunch",
"Bicycle Crunch"
],
"uses": 1
},
{
"name": "Weighted Plank",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, deep core",
"howTo": "Hold a forearm plank with a plate placed on your upper back by a partner. Keep your body straight and breathe steadily. Log the seconds held as reps and the plate as weight.",
"alternatives": [
"Plank Twist",
"Side Plank Reach-Throughs",
"Plank",
"Side Plank",
"Copenhagen Plank",
"Side Plank with Reach"
]
},
{
"name": "Weighted Russian Twist",
"category": "Core",
"equipment": "DB",
"type": "strength",
"muscles": "Obliques, abs",
"howTo": "Sit leaning back slightly with knees bent, holding a dumbbell or plate at your chest. Rotate your torso to bring the weight beside one hip, then the other. Keep your chest up and move slowly.",
"alsoCalled": [
"Russian Twists (Weighted)",
"Weighted Russian Twists",
"Weighted Seated Russian Twists"
],
"alternatives": [
"Side Plank Reach-Throughs",
"Cable Woodchoppers or Weighted Decline Sit-Ups",
"Plank Twist",
"Mason Twist",
"Russian Twist"
],
"uses": 2
},
{
"name": "Wide-Leg Sit-Ups",
"category": "Core",
"equipment": "BW",
"type": "strength",
"muscles": "Abs, hip flexors",
"howTo": "Lie on your back with legs straight and spread wide. Sit up, reaching your arms forward between your legs. Roll back down slowly.",
"uses": 2
},
{
"name": "45-Degree Back Extension",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, hamstrings, lower back",
"howTo": "Set the pad just below your hips on a 45-degree bench. Lower your upper body with a flat back, then raise it until your body is straight. Squeeze your glutes at the top.",
"alternatives": [
"Leg Extension",
"Leg Extension (Slow)"
],
"uses": 1
},
{
"name": "Alternating Side Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, inner thighs",
"howTo": "Step out wide to one side and sit back into that hip, keeping the other leg straight. Push back to the middle. Alternate sides each rep.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
],
"uses": 2
},
{
"name": "Back Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes, hamstrings, core",
"howTo": "Rest the bar across your upper back, feet about shoulder-width apart and toes slightly out. Brace and sit down between your hips until your thighs are at least parallel, knees tracking over your toes. Drive up through your whole foot; use safety arms for heavy sets.",
"alsoCalled": [
"Barbell Squat"
],
"alternatives": [
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat",
"Power Squats"
],
"uses": 4,
"popular": true
},
{
"name": "Balance Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, balance",
"howTo": "Rest the top of your back foot on a chair or bench behind you. Lower into a split squat on your front leg, then stand. Finish all reps before switching legs.",
"alternatives": [
"Sneaky Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Barbell Hip Thrust",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Glutes, hamstrings",
"howTo": "Sit with your upper back against a bench and a padded barbell across your hips, feet flat and hip-width apart. Drive through your heels to lift your hips until your body is straight from shoulders to knees, tucking your chin. Squeeze your glutes at the top, then lower under control.",
"alternatives": [
"Hip Thrust",
"Hip Thrust (Weighted)",
"Resistance Band Hip Thrust"
],
"uses": 3,
"popular": true
},
{
"name": "Barbell Walking Lunges",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes, core",
"howTo": "Rest a bar on your upper back and step forward into a lunge. Lower your back knee towards the floor, then step through into the next lunge. Use lighter weight than your squat and keep your balance.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
],
"uses": 1
},
{
"name": "Belt Squat",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Attach the belt around your hips and stand on the platform. Squat down with your chest up, then drive back up. Your back carries no load, so it's good for heavy leg work.",
"alternatives": [
"Hack Squat",
"Back Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Box Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Glutes, hamstrings, quads",
"howTo": "Set a box behind you at about knee height. Sit back onto it with control, pause briefly without relaxing, then drive up. Keep your shins fairly upright.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Bulgarian Split Squat",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand a stride in front of a bench with the top of your back foot resting on it. Lower straight down until your front thigh is about parallel, front knee in line with your toes. Push through the front heel to stand, and finish all reps before switching legs.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
]
},
{
"name": "Bulgarian Split Squat (Dumbbell)",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand a stride in front of a bench with the top of your back foot resting on it, a dumbbell in each hand. Lower straight down until your front thigh is about parallel to the floor, front knee in line with your toes. Push through the front heel to stand, and finish all reps before switching legs.",
"alsoCalled": [
"Dumbbell Bulgarian Split Squat"
],
"alternatives": [
"Goblet Squat",
"Deadlift Squats",
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats"
],
"uses": 3,
"popular": true
},
{
"name": "Cable Glute Kickback",
"category": "Legs",
"equipment": "CBL",
"type": "strength",
"muscles": "Glutes",
"howTo": "Attach an ankle strap to a low cable and face the machine, holding it for support. Kick your leg straight back, squeezing your glute. Return slowly and switch legs after your reps.",
"alsoCalled": [
"Cable Kickbacks",
"Cable Glute Kickbacks"
],
"alternatives": [
"Side Cable Kickback (Abduction)",
"Glute Kickback",
"Resistance Band Glute Kickback"
]
},
{
"name": "Cable Hip Abduction",
"category": "Legs",
"equipment": "CBL",
"type": "strength",
"muscles": "Outer glutes",
"howTo": "Stand side-on to a low cable with the strap on your outside ankle. Lift your leg out to the side. Return slowly.",
"alternatives": [
"Hip Abduction Machine",
"Side Cable Kickback (Abduction)"
]
},
{
"name": "Cable Hip Adduction",
"category": "Legs",
"equipment": "CBL",
"type": "strength",
"muscles": "Inner thighs",
"howTo": "Stand side-on to a low cable with the strap on your inside ankle. Pull your leg across in front of the other. Return slowly.",
"alternatives": [
"Hip Adduction Machine"
]
},
{
"name": "Cable Pull-Through",
"category": "Legs",
"equipment": "CBL",
"type": "strength",
"muscles": "Glutes, hamstrings",
"howTo": "Face away from a low cable holding a rope between your legs. Hinge forward with soft knees, then drive your hips forward to stand tall, squeezing your glutes. Keep your arms straight throughout."
},
{
"name": "Calf Raise Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, calves",
"howTo": "Squat down, stand up, and rise onto your toes at the top. Vary your foot position each set: feet forward, turned out, then turned in. Lower your heels with control. For exact form, follow the P90X video.",
"alternatives": [
"Calf Raises",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats"
],
"uses": 2
},
{
"name": "Calf Raises",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Calves",
"howTo": "Stand on the edge of a step or on the floor. Rise up onto your toes, pause, then lower slowly. Hold dumbbells to make it harder.",
"alternatives": [
"Calf Raise Squats",
"Seated Calf Raise",
"Standing Calf Raise",
"Tibialis Raise",
"Donkey Calf Raise",
"Standing Single-Leg Calf Raise"
],
"uses": 2
},
{
"name": "Cossack Squat",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Inner thighs, glutes, quads",
"howTo": "Stand with feet wide. Shift your weight to one side and squat down over that leg while the other stays straight, toes up. Push back to the middle and switch sides.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
]
},
{
"name": "Curtsy Lunge",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, inner thighs",
"howTo": "Step one foot behind and across your other leg, as in a curtsy. Lower until your front thigh is near parallel, then return. Alternate sides.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
]
},
{
"name": "Curtsy Lunge or Reverse Lunge",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, quads",
"howTo": "Do curtsy lunges (stepping back and across) or reverse lunges (stepping straight back). Lower under control and push through your front heel to stand. Add dumbbells to make it harder.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
],
"uses": 1
},
{
"name": "Deadlift Squats",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Quads, glutes, hamstrings",
"howTo": "Hold dumbbells at your sides and squat down to touch them to the floor. Stand up, then hinge with straight-ish legs into a deadlift. Alternate squat and deadlift each rep. For exact form, follow the P90X video.",
"alsoCalled": [
"Deadlift Squats (DB)"
],
"alternatives": [
"Goblet Squat",
"Bulgarian Split Squat (Dumbbell)",
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats"
],
"uses": 2
},
{
"name": "Donkey Calf Raise",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Calves",
"howTo": "Lean forward with your hips bent and hands supported, balls of your feet on a step. Rise up onto your toes, then lower slowly. Use the donkey calf machine if your gym has one.",
"alternatives": [
"Seated Calf Raise",
"Standing Calf Raise",
"Calf Raises",
"Calf Raise Squats",
"Tibialis Raise",
"Standing Single-Leg Calf Raise"
]
},
{
"name": "Dumbbell Walking Lunge",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Hold a dumbbell in each hand and step forward into a lunge. Lower your back knee towards the floor, then push through your front heel and step into the next lunge. Keep your torso upright and steps long.",
"alsoCalled": [
"Walking Lunges (DB)",
"Walking Dumbbell Lunge"
],
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
],
"uses": 4,
"popular": true
},
{
"name": "Frog Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Squat deep with your hands touching the floor between your feet, heels raised. Rise halfway up, staying on your toes, then sink back down. Keep your chest up. For exact form, follow the P90X video.",
"alternatives": [
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats",
"Run Stance Squats"
],
"uses": 2
},
{
"name": "Front Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes, upper back",
"howTo": "Rest the bar on the front of your shoulders with elbows high. Squat down keeping your chest tall, until your thighs are at least parallel. Drive back up without letting your elbows drop.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
],
"popular": true
},
{
"name": "Front Squats (BB or Goblet)",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Do front squats with a barbell, or goblet squats holding a dumbbell at your chest. Keep your chest tall and squat to at least parallel. Drive back up through your whole foot.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Glute Bridge",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, hamstrings",
"howTo": "Lie on your back with knees bent and feet flat. Press through your heels to lift your hips until your body is straight from shoulders to knees. Squeeze your glutes, then lower slowly."
},
{
"name": "Glute Kickback",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes",
"howTo": "On all fours, keep one knee bent at 90 degrees and push that foot up towards the ceiling. Squeeze your glute at the top without arching your back. Lower and finish all reps before switching legs.",
"alsoCalled": [
"Kickbacks",
"Glute Kickbacks"
],
"alternatives": [
"Cable Glute Kickback",
"Resistance Band Glute Kickback",
"Side Cable Kickback (Abduction)"
]
},
{
"name": "Goblet Squat",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Quads, glutes, core",
"howTo": "Hold a dumbbell or kettlebell against your chest with both hands. Squat down between your knees, keeping your chest up and elbows inside your knees. Stand back up through your heels.",
"alsoCalled": [
"Front Squats (Goblet)"
],
"alternatives": [
"Deadlift Squats",
"Bulgarian Split Squat (Dumbbell)",
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats"
],
"uses": 2,
"popular": true
},
{
"name": "Hack Squat",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand on the platform with your back against the pad and shoulders under the supports. Lower until your thighs are at least parallel, then press back up. Don't lock your knees out hard at the top.",
"alternatives": [
"Back Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat",
"Power Squats"
],
"uses": 1
},
{
"name": "Hip Abduction Machine",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Outer glutes, hips",
"howTo": "Sit with the pads against the outside of your knees. Push your knees apart, pause, then return slowly. Lean forward slightly to work your glutes more.",
"alsoCalled": [
"Thigh Abduction",
"Thigh Abductor"
],
"alternatives": [
"Cable Hip Abduction",
"Side Cable Kickback (Abduction)"
],
"uses": 4,
"popular": true
},
{
"name": "Hip Adduction Machine",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Inner thighs",
"howTo": "Sit with the pads against the inside of your knees. Squeeze your legs together, pause, then open slowly.",
"alsoCalled": [
"Thigh Adduction"
],
"alternatives": [
"Cable Hip Adduction"
],
"uses": 2
},
{
"name": "Hip Thrust",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, hamstrings",
"howTo": "Sit with your upper back against a bench and your feet flat, hip-width apart. Drive through your heels to lift your hips until your body is straight from shoulders to knees. Squeeze your glutes at the top, then lower.",
"alternatives": [
"Barbell Hip Thrust",
"Hip Thrust (Weighted)",
"Resistance Band Hip Thrust"
],
"uses": 1
},
{
"name": "Hip Thrust (Weighted)",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Glutes, hamstrings",
"howTo": "Use the hip thrust machine, or rest a weight across your hips with your upper back on a bench. Drive through your heels until your body is straight from shoulders to knees. Squeeze your glutes at the top, then lower under control.",
"alsoCalled": [
"Hip Thrusts (Weighted)"
],
"alternatives": [
"Hip Thrust",
"Barbell Hip Thrust",
"Resistance Band Hip Thrust"
],
"uses": 1
},
{
"name": "Hip Thrust / Glute Bridge Machine",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Glutes",
"howTo": "Set the pad across your hips on the hip thrust or glute bridge machine. Drive your hips up until your body is straight from shoulders to knees. Squeeze at the top and lower slowly.",
"alternatives": [
"Hip Thrust (Weighted)",
"Hip Thrust",
"Barbell Hip Thrust",
"Glute Bridge",
"Resistance Band Hip Thrust"
],
"uses": 1
},
{
"name": "Jump Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Squat down to about parallel, then jump straight up as high as you can. Land softly with bent knees and go straight into the next squat. Keep your knees in line with your toes.",
"alternatives": [
"Frog Squats",
"Wall Squats",
"Power Squats",
"Knee Tuck Jumps",
"Leapfrog Squats",
"Calf Raise Squats"
],
"uses": 2
},
{
"name": "Kettlebell Swing",
"category": "Legs",
"equipment": "KB",
"type": "strength",
"muscles": "Glutes, hamstrings, core, power",
"howTo": "Stand with feet wider than your hips and the kettlebell a little in front of you. Hike it back between your legs, then drive your hips forward to swing it to chest height. Let it swing back down and hinge into the next rep; the power comes from your hips, not your arms.",
"uses": 3
},
{
"name": "Knee Tuck Jumps",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, power",
"howTo": "Jump straight up and pull your knees up towards your chest. Land softly on the balls of your feet. Reset and repeat.",
"alternatives": [
"Jump Squats",
"Squat Reach Jumps"
],
"uses": 2
},
{
"name": "Lateral Leapfrog Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Squat down and jump sideways as far as you can, landing softly in a squat. Jump back the other way. Keep your knees in line with your toes.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
],
"uses": 2
},
{
"name": "Leapfrog Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Squat down and jump forward as far as you can, landing softly in a squat. Turn and jump back. Keep each landing controlled.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Calf Raise Squats",
"Run Stance Squats"
],
"uses": 2
},
{
"name": "Leg Curl",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Hamstrings",
"howTo": "Use a lying or seated leg curl machine with the pad just above your heels. Curl your heels towards your bum, then lower slowly. Keep your hips pressed into the pad.",
"alternatives": [
"Lying Leg Curl",
"Seated Leg Curl",
"Standing Leg Curl",
"Nordic Hamstring Curl"
],
"uses": 3
},
{
"name": "Leg Extension",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads",
"howTo": "Sit with the pad resting on your lower shins and your knees lined up with the machine's pivot. Straighten your legs until they're fully extended, squeezing your quads. Lower slowly.",
"alsoCalled": [
"Leg Extensions"
],
"alternatives": [
"Leg Extension (Slow)",
"45-Degree Back Extension"
],
"uses": 2,
"popular": true
},
{
"name": "Leg Extension (Slow)",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads",
"howTo": "Set up as for a leg extension. Lift for about two seconds, squeeze at the top, then lower over three to four seconds. Use a lighter weight to keep the slow pace.",
"alsoCalled": [
"Leg Extensions (Slow Tempo)"
],
"alternatives": [
"Leg Extension",
"45-Degree Back Extension"
],
"uses": 1
},
{
"name": "Leg Press",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes, hamstrings",
"howTo": "Sit in the leg press with your feet shoulder-width apart in the middle of the platform. Lower until your knees are at about 90 degrees without your lower back lifting off the pad. Press back up without locking your knees.",
"alternatives": [
"Single-Leg Press",
"Leg Press (Wide Stance)"
],
"uses": 4,
"popular": true
},
{
"name": "Leg Press (Wide Stance)",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Glutes, inner thighs, quads",
"howTo": "Place your feet wide and high on the platform, toes turned out slightly. Lower until your knees reach about 90 degrees, keeping them in line with your toes. Press back up without locking out.",
"alternatives": [
"Leg Press",
"Single-Leg Press"
],
"uses": 1
},
{
"name": "Lying Leg Curl",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Hamstrings",
"howTo": "Lie face down with the pad just above your heels and your knees just off the bench. Curl your heels towards your bum, then lower slowly. Keep your hips down.",
"alsoCalled": [
"Lying Hamstring Curl"
],
"alternatives": [
"Leg Curl",
"Seated Leg Curl",
"Standing Leg Curl",
"Nordic Hamstring Curl"
],
"uses": 3,
"popular": true
},
{
"name": "Mary Katherine Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Lunge forward with one leg, push back to standing, then lunge back with the same leg. Alternate the forward and back lunge without resting your foot. Switch legs halfway through. For exact form, follow the P90X video.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Nordic Hamstring Curl",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Hamstrings",
"howTo": "Kneel with your ankles anchored under something solid. Lower your body forward as slowly as you can, keeping a straight line from knees to head. Catch yourself with your hands and push back up.",
"alternatives": [
"Leg Curl",
"Lying Leg Curl",
"Seated Leg Curl",
"Standing Leg Curl"
]
},
{
"name": "Pause Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Squat down as normal and hold the bottom position for two to three seconds. Stay braced, then drive back up. Use less weight than your normal squat.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Power Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Squat down and touch the floor, then jump up explosively. Land softly and go straight into the next rep. Keep your chest up.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Leapfrog Squats",
"Calf Raise Squats",
"Run Stance Squats"
],
"uses": 2
},
{
"name": "Resistance Band Glute Kickback",
"category": "Legs",
"equipment": "BND",
"type": "strength",
"muscles": "Glutes",
"howTo": "Loop a band around your feet on all fours or standing. Push one leg back against the band, squeezing your glute. Return slowly and switch sides.",
"alternatives": [
"Glute Kickback",
"Cable Glute Kickback",
"Side Cable Kickback (Abduction)"
]
},
{
"name": "Resistance Band Hip Thrust",
"category": "Legs",
"equipment": "BND",
"type": "strength",
"muscles": "Glutes",
"howTo": "Loop the band across your hips and hold it down by your sides, back against a bench. Drive your hips up against the band. Squeeze at the top and lower slowly.",
"alternatives": [
"Hip Thrust",
"Barbell Hip Thrust",
"Hip Thrust (Weighted)"
]
},
{
"name": "Resistance Band Lateral Walk",
"category": "Legs",
"equipment": "BND",
"type": "strength",
"muscles": "Outer glutes, hips",
"howTo": "Loop a band around your legs just above your knees or at your ankles. Sit into a half squat and step sideways, keeping tension in the band. Take the same number of steps each way.",
"alsoCalled": [
"Band Lateral Walks"
],
"uses": 1
},
{
"name": "Resistance Band Monster Walk",
"category": "Legs",
"equipment": "BND",
"type": "strength",
"muscles": "Glutes, hips",
"howTo": "Loop a band above your knees and get into a half squat. Walk forwards and backwards with wide, diagonal steps. Keep tension in the band the whole time."
},
{
"name": "Resistance Band Squat",
"category": "Legs",
"equipment": "BND",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand on the band and hold the handles at your shoulders. Squat down to parallel and stand back up against the band. Keep your knees in line with your toes.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Reverse Lunge",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Step one foot back and lower your back knee towards the floor. Push through your front heel to return to standing. Alternate legs or finish one side first.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
]
},
{
"name": "Romanian Deadlift (BB or DB)",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Hamstrings, glutes",
"howTo": "Hold a barbell or dumbbells in front of your thighs with soft knees. Push your hips back and lower the weight close to your legs until you feel a hamstring stretch. Squeeze your glutes to stand.",
"alternatives": [
"Deadlift Squats",
"Single-Leg Romanian Deadlift"
]
},
{
"name": "Run Stance Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Start in a sprinter's crouch with one hand down. Jump up and switch legs in the air, landing in the opposite stance. Keep the landing soft. For exact form, follow the P90X video.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
],
"uses": 2
},
{
"name": "Seated Calf Raise",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Calves (soleus)",
"howTo": "Sit with the pad on your thighs and the balls of your feet on the platform. Raise your heels as high as you can, then lower into a full stretch. Move slowly.",
"alternatives": [
"Standing Calf Raise",
"Calf Raises",
"Calf Raise Squats",
"Donkey Calf Raise",
"Tibialis Raise",
"Standing Single-Leg Calf Raise"
],
"uses": 1
},
{
"name": "Seated Leg Curl",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Hamstrings",
"howTo": "Sit with the pad behind your lower calves and the thigh pad locked down. Pull your heels down and back as far as you can. Return slowly.",
"alsoCalled": [
"Seated Hamstring Curl"
],
"alternatives": [
"Leg Curl",
"Lying Leg Curl",
"Standing Leg Curl",
"Nordic Hamstring Curl"
],
"uses": 2,
"popular": true
},
{
"name": "Side Cable Kickback (Abduction)",
"category": "Legs",
"equipment": "CBL",
"type": "strength",
"muscles": "Outer glutes",
"howTo": "Stand side-on to a low cable with the ankle strap on your outside leg. Lift your leg out to the side, keeping your toes pointing forward. Return slowly and switch sides.",
"alsoCalled": [
"Side Cable Kickbacks",
"Side Cable Kickbacks (Abduction)"
],
"alternatives": [
"Hip Abduction Machine",
"Cable Hip Abduction",
"Cable Glute Kickback",
"Glute Kickback",
"Resistance Band Glute Kickback"
]
},
{
"name": "Single-Leg Press",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Put one foot in the middle of the platform. Lower slowly until your knee reaches about 90 degrees, then press back up. Finish all reps before switching legs.",
"alsoCalled": [
"One-Legged Leg Press"
],
"alternatives": [
"Leg Press",
"Leg Press (Wide Stance)"
],
"uses": 2
},
{
"name": "Single-Leg Romanian Deadlift",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Hamstrings, glutes, balance",
"howTo": "Stand on one leg holding a dumbbell in the opposite hand. Hinge forward, letting your free leg lift behind you, until you feel a hamstring stretch. Return to standing and switch sides after your reps.",
"alternatives": [
"Deadlift Squats"
]
},
{
"name": "Single-Leg Wall Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Lean your back against a wall and slide down until your knees are at 90 degrees. Lift one foot off the floor and hold. Switch legs halfway through the time.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
],
"uses": 2
},
{
"name": "Smith Machine Squat",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand under the Smith bar with your feet slightly in front of you. Squat down to at least parallel and drive back up. Set the safety stops before you start.",
"alternatives": [
"Hack Squat",
"Back Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Smith Machine Squat or Hack Squat",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Use either the Smith machine or the hack squat machine. Lower until your thighs are at least parallel, then drive up through your whole foot. Keep your back against the pad or your chest tall.",
"alternatives": [
"Hack Squat",
"Back Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
],
"uses": 1
},
{
"name": "Sneaky Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Lower slowly into a lunge until your back knee nearly touches the floor. Rise back up slowly, as if sneaking. Alternate legs. For exact form, follow the P90X video.",
"alternatives": [
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Split Squat",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Stand in a long split stance with both feet on the floor. Lower your back knee towards the floor, then push up through your front foot. Finish all reps before switching legs.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats"
]
},
{
"name": "Squat Reach Jumps",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, power",
"howTo": "Squat down and touch the floor, then jump up reaching your arms overhead. Land softly back into the squat. Move quickly between reps.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Power Squats",
"Knee Tuck Jumps",
"Leapfrog Squats"
],
"uses": 2
},
{
"name": "Standing Calf Raise",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Calves",
"howTo": "Stand on the edge of a step or calf machine with your heels hanging off. Rise up onto your toes as high as you can, pause, then lower slowly into a full stretch. Keep your knees straight.",
"alsoCalled": [
"Standing Calf Raises"
],
"alternatives": [
"Seated Calf Raise",
"Calf Raises",
"Calf Raise Squats",
"Donkey Calf Raise",
"Tibialis Raise",
"Standing Single-Leg Calf Raise"
],
"uses": 5,
"popular": true
},
{
"name": "Standing Leg Curl",
"category": "Legs",
"equipment": "MCH",
"type": "strength",
"muscles": "Hamstrings",
"howTo": "Stand at the machine with the pad behind one ankle. Curl your heel up towards your bum. Lower slowly and switch legs after your reps.",
"alternatives": [
"Leg Curl",
"Lying Leg Curl",
"Seated Leg Curl",
"Nordic Hamstring Curl"
]
},
{
"name": "Standing Single-Leg Calf Raise",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Calves",
"howTo": "Stand on one foot on a step, holding a dumbbell and a support. Rise up onto your toes, then lower slowly into a stretch. Switch legs after your reps.",
"alternatives": [
"Calf Raises",
"Seated Calf Raise",
"Calf Raise Squats",
"Standing Calf Raise",
"Tibialis Raise",
"Donkey Calf Raise"
]
},
{
"name": "Step-Back Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Step one foot back and lower your back knee towards the floor. Push through your front heel to return. Alternate legs.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Step-Up",
"category": "Legs",
"equipment": "DB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Place one foot on a box or bench at about knee height. Drive through that foot to stand up on the box, then step down with control. Finish all reps before switching legs.",
"alsoCalled": [
"Step-ups"
],
"uses": 1
},
{
"name": "Super Skaters",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Glutes, quads, power",
"howTo": "Leap sideways onto one leg, letting the other swing behind you, like a speed skater. Touch the floor with your opposite hand if you can, then leap back. Keep the landings soft.",
"uses": 2
},
{
"name": "Tempo Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Lower into the squat slowly, taking about three seconds. Drive back up at normal speed. Keep the slow pace on every rep.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Three-Way Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes, inner thighs",
"howTo": "Lunge forward, then out to the side, then back with the same leg, returning to standing each time. That's one rep. Switch legs halfway through.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Tibialis Raise",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Shins (tibialis)",
"howTo": "Lean your back against a wall with your heels about a foot in front of you. Lift your toes as high as you can, then lower slowly. Keep your legs straight.",
"alternatives": [
"Calf Raises",
"Calf Raise Squats",
"Seated Calf Raise",
"Standing Calf Raise",
"Donkey Calf Raise",
"Standing Single-Leg Calf Raise"
]
},
{
"name": "Toe Roll Iso Lunges",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Hold a lunge with your back knee just off the floor. Rise up onto the toes of your front foot, then lower your heel back down, staying low. Switch legs halfway through. For exact form, follow the P90X video.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Mary Katherine Lunges",
"Alternating Side Lunges"
],
"uses": 2
},
{
"name": "Walking Lunge",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads, glutes",
"howTo": "Step forward into a lunge, lowering your back knee towards the floor. Push off and bring your back foot through into the next lunge. Keep your torso upright.",
"alternatives": [
"Sneaky Lunges",
"Balance Lunges",
"Step-Back Lunges",
"Three-Way Lunges",
"Toe Roll Iso Lunges",
"Mary Katherine Lunges"
]
},
{
"name": "Wall Squats",
"category": "Legs",
"equipment": "BW",
"type": "strength",
"muscles": "Quads",
"howTo": "Lean your back against a wall and slide down until your knees are at 90 degrees. Hold the position for the time set. Log the seconds held as reps.",
"alternatives": [
"Frog Squats",
"Jump Squats",
"Power Squats",
"Leapfrog Squats",
"Calf Raise Squats",
"Run Stance Squats"
],
"uses": 2
},
{
"name": "Zercher Squat",
"category": "Legs",
"equipment": "BB",
"type": "strength",
"muscles": "Quads, glutes, upper back, core",
"howTo": "Hold the bar in the crook of your elbows, close to your body. Squat down keeping your chest tall, then stand back up. Pad the bar if it hurts your arms.",
"alternatives": [
"Back Squat",
"Hack Squat",
"Frog Squats",
"Jump Squats",
"Wall Squats",
"Goblet Squat"
]
},
{
"name": "Calf Stretch",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Calves",
"howTo": "Stand facing a wall with your hands on it and one foot stepped back. Keep the back heel down and the leg straight, leaning forward until you feel the stretch. Hold, then switch sides.",
"alsoIn": [
"Yoga"
],
"alternatives": [
"Hamstring Stretch",
"Hip Flexor Stretch",
"Figure-4 Glute Stretch"
],
"uses": 1,
"popular": true
},
{
"name": "Child’s Pose Breathing",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Lower back, hips, breathing",
"howTo": "Kneel and sit back towards your heels, reaching your arms forward on the floor. Breathe slowly into your back and ribs. Hold for the time set.",
"alsoCalled": [
"Child's Pose"
],
"alsoIn": [
"Yoga"
],
"uses": 1,
"popular": true
},
{
"name": "Figure-4 Glute Stretch",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Glutes, hips",
"howTo": "Lie on your back and cross one ankle over the opposite knee. Pull the bottom leg towards your chest until you feel a stretch in the crossed leg's glute. Hold, then switch sides.",
"alsoCalled": [
"Reclined Pigeon"
],
"alsoIn": [
"Yoga"
],
"alternatives": [
"Calf Stretch",
"Hamstring Stretch",
"Hip Flexor Stretch"
],
"uses": 1,
"popular": true
},
{
"name": "Hamstring Stretch",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Hamstrings",
"howTo": "Sit or stand with one leg straight in front of you, heel on the floor or a low step. Hinge forward from your hips with a flat back until you feel a stretch behind your thigh. Hold without bouncing, then switch sides.",
"alsoIn": [
"Yoga"
],
"alternatives": [
"Calf Stretch",
"Hip Flexor Stretch",
"Figure-4 Glute Stretch"
],
"uses": 1,
"popular": true
},
{
"name": "Hip Flexor Stretch",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Hip flexors",
"howTo": "Kneel on one knee with the other foot flat in front of you. Squeeze the glute of the kneeling leg and shift your hips gently forward until you feel a stretch at the front of that hip. Hold, then switch sides; log the seconds as reps.",
"alsoCalled": [
"Runner's Lunge",
"Low Lunge"
],
"alsoIn": [
"Yoga"
],
"alternatives": [
"Calf Stretch",
"Hamstring Stretch",
"Figure-4 Glute Stretch"
],
"uses": 1,
"popular": true
},
{
"name": "Pigeon Pose",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Glutes, hips",
"howTo": "From all fours, bring one knee forward behind your wrist with that shin angled across, and stretch the other leg straight back. Sink your hips down evenly and fold forward over your front leg if it feels good. Hold, then switch sides; log the seconds as reps.",
"alsoCalled": [
"Pigeon Stretch"
],
"alsoIn": [
"Yoga"
],
"popular": true
},
{
"name": "Single-Leg Balance",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Ankles, balance",
"howTo": "Stand on one leg with a slight bend in the knee, near a wall for support if needed. Hold steady without letting your hip drop. Switch legs; close your eyes to make it harder.",
"alsoIn": [
"Yoga"
],
"uses": 1,
"popular": true
},
{
"name": "Thoracic Rotations",
"category": "Mobility",
"equipment": null,
"type": "mobility",
"muscles": "Upper back, spine",
"howTo": "Lie on your side with knees bent and arms straight out in front, palms together. Open your top arm across to the other side, letting your chest turn to the ceiling while your knees stay down. Return slowly and switch sides after your reps.",
"alsoIn": [
"Yoga"
],
"uses": 1,
"popular": true
},
{
"name": "Alternating Shoulder Presses",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Delts, triceps",
"howTo": "Hold a dumbbell at each shoulder. Press one arm up, lower it, then press the other, alternating each rep. Keep your core braced and avoid leaning.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Seated Dumbbell Shoulder Press",
"Pike Presses"
],
"uses": 1
},
{
"name": "Arnold Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Start with dumbbells in front of your shoulders, palms facing you. Press up while rotating your palms to face forward at the top. Reverse the rotation as you lower.",
"alternatives": [
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press",
"Pike Presses"
],
"uses": 1,
"popular": true
},
{
"name": "Back Flys",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, upper back",
"howTo": "Bend forward at the hips with a flat back, holding light dumbbells below your chest. Raise your arms out to the sides, squeezing your shoulder blades together. Lower slowly.",
"alsoCalled": [
"Back Flys (DB)"
],
"alternatives": [
"Pour Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys",
"Two-Angle Shoulder Flys",
"Seated Bent-Over Rear Delt Fly"
],
"uses": 1
},
{
"name": "Barbell Shrug",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Traps",
"howTo": "Hold the bar in front of your thighs with straight arms. Lift your shoulders straight up towards your ears, pause, then lower. Don't roll your shoulders.",
"alsoCalled": [
"Barbell Shrugs",
"Front Barbell Shrugs"
],
"alternatives": [
"Dumbbell Shrugs",
"Trap Bar Shrugs",
"Behind-the-Back Barbell Shrugs",
"Cable Shrugs",
"Smith Machine Shrugs",
"Incline Dumbbell Shrugs"
],
"uses": 1
},
{
"name": "Behind-the-Back Barbell Shrugs",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Traps",
"howTo": "Hold the bar behind your thighs with straight arms. Shrug your shoulders straight up, pause, then lower slowly. Keep your chest up.",
"alternatives": [
"Barbell Shrug",
"Dumbbell Shrugs",
"Trap Bar Shrugs",
"Cable Shrugs",
"Smith Machine Shrugs",
"Incline Dumbbell Shrugs"
]
},
{
"name": "Bradford Press",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Front and side delts",
"howTo": "Start with the bar at your collarbone. Press it just over your head and lower it behind your neck, then press it back over to the front. Use light weight and keep the bar moving over your head without locking out.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Cable Lateral Raise",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Side delts",
"howTo": "Stand side-on to a low cable and hold the handle in your far hand. Raise your arm out to the side up to shoulder height, elbow slightly bent. Lower slowly and switch sides after your reps.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise"
],
"uses": 3,
"popular": true
},
{
"name": "Cable Shrugs",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Traps",
"howTo": "Stand between low cables or face a low cable with a bar. Shrug your shoulders straight up and hold for a second. Lower slowly.",
"alternatives": [
"Barbell Shrug",
"Dumbbell Shrugs",
"Trap Bar Shrugs",
"Smith Machine Shrugs",
"Incline Dumbbell Shrugs",
"Behind-the-Back Barbell Shrugs"
]
},
{
"name": "Cuban Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rotator cuff, delts",
"howTo": "Hold light dumbbells and do an upright row until your elbows reach shoulder height. Rotate your forearms up until they point at the ceiling, then press overhead. Reverse each step to lower.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press"
]
},
{
"name": "Deep Swimmer’s Presses",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Delts, triceps",
"howTo": "Hold dumbbells at your shoulders, palms facing you. Press up while rotating your palms forward, then lower and rotate back, like a slow, deep Arnold press. Keep your core tight throughout. For exact form, follow the P90X video.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press",
"Pike Presses"
],
"uses": 1
},
{
"name": "Dumbbell Front Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front delts",
"howTo": "Stand with dumbbells in front of your thighs, palms facing you. Raise them in front of you to shoulder height with a slight bend in your elbows. Lower slowly without swinging.",
"alsoCalled": [
"Front Raise - Dumbbell",
"Front Dumbbell Raise",
"Dumbbell Front Raises"
],
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise",
"Machine Lateral Raise"
],
"uses": 2,
"popular": true
},
{
"name": "Dumbbell Lateral Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side delts",
"howTo": "Stand tall with a dumbbell in each hand, elbows slightly bent. Raise your arms out to the sides up to shoulder height, leading with your elbows. Lower slowly, without swinging or shrugging.",
"alsoCalled": [
"Lat Raise",
"Lateral Raise",
"DB Lateral Raise",
"Dumbbell Lateral Raises"
],
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise",
"Machine Lateral Raise"
],
"uses": 3,
"popular": true
},
{
"name": "Dumbbell Rear Delt Fly",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, upper back",
"howTo": "Hinge forward with a flat back and dumbbells hanging below your chest. Raise your arms out to the sides with a slight elbow bend, squeezing your shoulder blades. Lower slowly.",
"alsoCalled": [
"Rear Delt Bent-Over Flys",
"Rear Delt Fly - Dumbbell",
"Rear Delt Fly"
],
"alternatives": [
"Rear Delt Cable Fly (Face Pull Style)",
"Side-Angle DB Lateral Raise",
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"In & Out Shoulder Flys"
],
"uses": 2,
"popular": true
},
{
"name": "Dumbbell Shoulder Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Hold a dumbbell in each hand at shoulder height, palms facing forward. Press the weights up until your arms are straight and the dumbbells nearly touch. Lower slowly back to shoulder height.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press",
"Pike Presses"
],
"uses": 2
},
{
"name": "Dumbbell Shrugs",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Traps",
"howTo": "Stand with a dumbbell in each hand at your sides. Lift your shoulders up towards your ears, hold for a second, then lower. Keep your arms straight.",
"alternatives": [
"Barbell Shrug",
"Incline Dumbbell Shrugs",
"Cable Shrugs",
"Trap Bar Shrugs",
"Smith Machine Shrugs",
"Behind-the-Back Barbell Shrugs"
],
"uses": 1,
"popular": true
},
{
"name": "Face Pulls (Rear Delt Focus)",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Rear delts, rotator cuff",
"howTo": "Set the rope at face height and stand back so your arms are straight. Pull the rope towards your eyes with elbows high, finishing with your hands beside your ears. Keep the weight light enough to hold the squeeze for a second.",
"alternatives": [
"Rear Delt Cable Fly (Face Pull Style)"
],
"uses": 1
},
{
"name": "Fly-Row Presses",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, upper back, delts",
"howTo": "Hinge forward with dumbbells and do a rear delt fly, then a row. Stand up and press the weights overhead to finish one rep. Keep each part controlled. For exact form, follow the P90X video.",
"alternatives": [
"Back Flys",
"Pour Flys",
"Scarecrows",
"Arnold Press",
"Slo-Mo Throws",
"Deep Swimmer’s Presses"
],
"uses": 1
},
{
"name": "Front DB Raise or Barbell Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front delts",
"howTo": "Use dumbbells or a barbell held in front of your thighs. Raise the weight in front of you to shoulder height with soft elbows. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "Front Raise - Plate",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Front delts",
"howTo": "Hold a weight plate at the sides with both hands, arms nearly straight. Raise it in front of you to shoulder height. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Cable Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise"
]
},
{
"name": "Handstand Push-Up",
"category": "Shoulders",
"equipment": "BW",
"type": "strength",
"muscles": "Delts, triceps, upper back",
"howTo": "Kick up into a handstand against a wall with hands just wider than your shoulders. Lower your head to the floor slowly, then press back up. An advanced move; practise pike push-ups first.",
"alternatives": [
"Pike Push-Up"
]
},
{
"name": "I-Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Lower traps, rear delts",
"howTo": "Lie face down on an incline bench with light dumbbells. Raise your arms straight in front of you in line with your body, like the letter I. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "IYT Raises",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, traps, rotator cuff",
"howTo": "Lie face down on an incline bench with light dumbbells. Do one rep each of I (arms forward), Y (arms up and out) and T (arms out to the sides), which counts as one. Keep the weights light and the movement slow.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "In & Out Shoulder Flys",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side and front delts",
"howTo": "Hold light dumbbells and raise them out to the sides to shoulder height. Lower, then raise them in front to shoulder height. Alternate side and front each rep. For exact form, follow the P90X video.",
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"Two-Angle Shoulder Flys",
"Seated Bent-Over Rear Delt Fly"
],
"uses": 1
},
{
"name": "In & Out Straight-Arm Shoulder Flys",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side and front delts",
"howTo": "Keep your arms straight and raise light dumbbells out to the sides, then lower. Next rep, raise them straight in front. Keep alternating and move slowly. For exact form, follow the P90X video.",
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys",
"Two-Angle Shoulder Flys"
],
"uses": 1
},
{
"name": "Incline Dumbbell Shrugs",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Mid and lower traps",
"howTo": "Lie face down on an incline bench with dumbbells hanging. Shrug your shoulder blades up and back, pause, then lower. Keep your arms straight.",
"alternatives": [
"Dumbbell Shrugs",
"Barbell Shrug",
"Cable Shrugs",
"Trap Bar Shrugs",
"Smith Machine Shrugs",
"Behind-the-Back Barbell Shrugs"
]
},
{
"name": "Isometric Lateral Raise Hold",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side delts",
"howTo": "Raise light dumbbells out to the sides to shoulder height. Hold them there with your arms still for the time set. Log the seconds held as reps.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "Lean-Away Cable Lateral Raise",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Side delts",
"howTo": "Hold a cable machine with one hand and lean away from it, holding the low handle in your other hand. Raise your arm out to the side up to shoulder height. Lower slowly; the lean keeps tension at the bottom.",
"alternatives": [
"Cable Lateral Raise",
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise"
]
},
{
"name": "Machine Lateral Raise",
"category": "Shoulders",
"equipment": "MCH",
"type": "strength",
"muscles": "Side delts",
"howTo": "Sit at the lateral raise machine with the pads against the outside of your upper arms. Raise your arms out to the sides up to shoulder height. Lower slowly without letting the weights rest.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Cable Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise"
],
"uses": 1
},
{
"name": "Machine Rear Delt Fly",
"category": "Shoulders",
"equipment": "MCH",
"type": "strength",
"muscles": "Rear delts",
"howTo": "Sit facing the pec deck pad with the handles set for rear delts. Push the handles back and out until your arms are in line with your shoulders. Return slowly.",
"alsoCalled": [
"Rear Delt Fly - Machine",
"Reverse Machine Flyes",
"Rear Delt Machine"
],
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Rear Delt Cable Fly",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys"
],
"uses": 2,
"popular": true
},
{
"name": "Neutral-Grip Shoulder Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front delts, triceps",
"howTo": "Hold dumbbells at your shoulders with palms facing each other. Press up until your arms are straight, keeping your elbows slightly forward. Lower slowly.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press"
]
},
{
"name": "Overhead Press",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Front and side delts, triceps, upper chest",
"howTo": "Stand with the bar at your collarbone, hands just outside your shoulders and glutes squeezed. Press the bar straight up, moving your head back slightly so it clears your chin, then push your head through at the top. Lower to your collarbone with control.",
"alsoCalled": [
"Overhead Barbell Press"
],
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
],
"popular": true
},
{
"name": "Pike Presses",
"category": "Shoulders",
"equipment": "BW",
"type": "strength",
"muscles": "Delts, triceps",
"howTo": "Get into a pike with hips high, hands and feet on the floor. Bend your elbows to lower your head towards the floor, then press back up. Put your feet on a step to make it harder.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press"
],
"uses": 1
},
{
"name": "Pike Push-Up",
"category": "Shoulders",
"equipment": "BW",
"type": "strength",
"muscles": "Delts, triceps",
"howTo": "Start in a push-up position, then walk your feet in so your hips are high and your body forms an upside-down V. Lower the top of your head towards the floor between your hands. Push back up to the V.",
"alternatives": [
"Handstand Push-Up"
]
},
{
"name": "Plate Raise",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Front delts, upper chest",
"howTo": "Hold a plate at waist height with both hands. Raise it up to eye level with slightly bent elbows, then lower slowly. Keep your torso still.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Cable Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise"
]
},
{
"name": "Pour Flys",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side delts",
"howTo": "Raise dumbbells out to the sides to shoulder height. At the top, tip your hands forward as if pouring from a jug, then tip back and lower. Use light weights. For exact form, follow the P90X video.",
"alternatives": [
"Back Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys",
"Two-Angle Shoulder Flys",
"Seated Bent-Over Rear Delt Fly"
],
"uses": 1
},
{
"name": "Push Press",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Delts, triceps, legs",
"howTo": "Start with the bar at your collarbone. Dip slightly at the knees, then drive up through your legs and press the bar overhead in one movement. Lower it back to your shoulders with control.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Rear Delt Cable Fly",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Rear delts",
"howTo": "Stand between two cables set at shoulder height, holding the opposite handle in each hand. Pull your arms out and back until they're level with your shoulders. Return slowly.",
"alsoCalled": [
"Cable Rear Delt Fly",
"Rear-Delt Cable Fly"
],
"alternatives": [
"Rear Delt Cable Fly (Face Pull Style)",
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Machine Rear Delt Fly",
"Dumbbell Rear Delt Fly"
],
"uses": 3
},
{
"name": "Rear Delt Cable Fly (Face Pull Style)",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Rear delts, upper back",
"howTo": "Hold cable handles at shoulder height with arms crossed in front of you. Pull your hands out and back, leading with your elbows, as in a face pull. Return slowly without shrugging.",
"alsoCalled": [
"Rear Delt Cable Fly (Face-Pull Style)"
],
"alternatives": [
"Dumbbell Rear Delt Fly",
"Side-Angle DB Lateral Raise",
"Rear Delt Cable Fly",
"Face Pulls (Rear Delt Focus)",
"Back Flys",
"Pour Flys"
],
"uses": 1
},
{
"name": "Resistance Band Front Raise",
"category": "Shoulders",
"equipment": "BND",
"type": "strength",
"muscles": "Front delts",
"howTo": "Stand on the band and hold the ends in front of your thighs. Raise your arms in front of you to shoulder height. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Cable Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise"
]
},
{
"name": "Resistance Band Lateral Raise",
"category": "Shoulders",
"equipment": "BND",
"type": "strength",
"muscles": "Side delts",
"howTo": "Stand on the band and hold an end in each hand. Raise your arms out to the sides up to shoulder height. Lower slowly against the band.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Cable Lateral Raise",
"Dumbbell Front Raise",
"Machine Lateral Raise",
"Dumbbell Lateral Raise"
]
},
{
"name": "Resistance Band Rear Delt Fly",
"category": "Shoulders",
"equipment": "BND",
"type": "strength",
"muscles": "Rear delts",
"howTo": "Hold a band in front of you at shoulder height with straight arms. Pull it apart until your arms are out to the sides. Return slowly.",
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Rear Delt Cable Fly",
"Machine Rear Delt Fly",
"Dumbbell Rear Delt Fly"
]
},
{
"name": "Resistance Band Shoulder Press",
"category": "Shoulders",
"equipment": "BND",
"type": "strength",
"muscles": "Delts, triceps",
"howTo": "Stand on the band and hold the handles at your shoulders. Press up until your arms are straight. Lower slowly against the band.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Scaption Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front and side delts, rotator cuff",
"howTo": "Hold light dumbbells with thumbs pointing up. Raise your arms up and out at about 30 degrees in front of your body, to shoulder height. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "Scarecrows",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rotator cuff, rear delts",
"howTo": "Raise your elbows out to shoulder height with forearms pointing down, holding light dumbbells. Rotate your forearms up until they point at the ceiling, keeping your elbows still. Rotate back down slowly.",
"alternatives": [
"Slo-Mo Throws",
"Fly-Row Presses",
"Upright Rows",
"Upright Cable Row (Shoulders)"
],
"uses": 1
},
{
"name": "Seated Bent-Over Rear Delt Fly",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, upper back",
"howTo": "Sit on the end of a bench and lean forward over your knees with dumbbells under your legs. Raise the weights out to the sides up to shoulder height. Lower slowly.",
"alsoCalled": [
"Seated Bent-Over Back Flys",
"Seated Bent-Over Rear Delt Raises"
],
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys",
"Two-Angle Shoulder Flys"
],
"uses": 2
},
{
"name": "Seated DB Shoulder Press or Military Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Do a seated dumbbell press or a barbell military press. Press from shoulder height to straight arms overhead. Lower with control and keep your back against the pad or your core braced.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press"
]
},
{
"name": "Seated Dumbbell Shoulder Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Sit on a bench set upright with a dumbbell at each shoulder, palms facing forward. Press up until your arms are straight, without arching your lower back. Lower slowly to shoulder height.",
"alsoCalled": [
"Seated DB Shoulder Press"
],
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Pike Presses"
],
"uses": 4,
"popular": true
},
{
"name": "Seated Shoulder Press Machine",
"category": "Shoulders",
"equipment": "MCH",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Set the seat so the handles start at shoulder height. Press up until your arms are nearly straight, then lower slowly. Keep your back against the pad.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Side Lateral Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side delts",
"howTo": "Stand with a dumbbell in each hand at your sides, palms facing in. Raise your arms straight out to your sides up to shoulder height, keeping a slight bend in your elbows. Lower slowly without swinging.",
"alsoCalled": [
"Side Lat Raise"
],
"alternatives": [
"Weighted T-Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise",
"Machine Lateral Raise"
],
"uses": 1
},
{
"name": "Side-Angle DB Lateral Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side delts",
"howTo": "Lean slightly to one side, holding a support with your free hand, and hold a dumbbell in the other. Raise it out to the side up to shoulder height. Lower slowly and finish all reps before switching sides.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Cable Lateral Raise",
"Machine Lateral Raise"
],
"uses": 1
},
{
"name": "Single-Arm Dumbbell Shoulder Press",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Delts, triceps, core",
"howTo": "Hold one dumbbell at shoulder height and brace your core. Press it overhead without leaning to the side. Lower slowly and finish all reps before switching arms.",
"alternatives": [
"Arnold Press",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses",
"Seated Dumbbell Shoulder Press"
]
},
{
"name": "Slo-Mo Throws",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Shoulders, core",
"howTo": "Step forward into a lunge while slowly drawing one arm back and through as if throwing a ball, holding a light dumbbell. Return slowly and alternate sides. Keep the whole movement slow and controlled. For exact form, follow the P90X video.",
"alternatives": [
"Scarecrows",
"Fly-Row Presses",
"Upright Rows",
"Upright Cable Row (Shoulders)"
],
"uses": 1
},
{
"name": "Smith Machine Shoulder Press",
"category": "Shoulders",
"equipment": "MCH",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Sit on an upright bench under the Smith bar, which should be in front of your face. Press it up until your arms are straight, then lower to chin height. Set the safety stops first.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Smith Machine Shrugs",
"category": "Shoulders",
"equipment": "MCH",
"type": "strength",
"muscles": "Traps",
"howTo": "Stand facing the Smith bar and hold it in front of your thighs. Shrug straight up, pause, then lower slowly. Keep your arms straight.",
"alternatives": [
"Barbell Shrug",
"Dumbbell Shrugs",
"Cable Shrugs",
"Trap Bar Shrugs",
"Incline Dumbbell Shrugs",
"Behind-the-Back Barbell Shrugs"
]
},
{
"name": "Standing Military Press (or Smith Machine Press)",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Front and side delts, triceps",
"howTo": "Press a barbell overhead standing, or use the Smith machine if you want more stability. Start at your collarbone and press straight up until your arms are locked out. Lower with control, keeping your ribs down and glutes tight.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
],
"uses": 1
},
{
"name": "T-Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, mid-traps",
"howTo": "Lie face down on an incline bench with light dumbbells. Raise your arms straight out to the sides into a T shape. Squeeze your shoulder blades at the top, then lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "Trap Bar Shrugs",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Traps",
"howTo": "Stand inside the trap bar holding the handles at your sides. Shrug straight up, pause, then lower slowly. Keep your arms straight and chest up.",
"alternatives": [
"Barbell Shrug",
"Dumbbell Shrugs",
"Behind-the-Back Barbell Shrugs",
"Cable Shrugs",
"Smith Machine Shrugs",
"Incline Dumbbell Shrugs"
]
},
{
"name": "Two-Angle Shoulder Flys",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Side and front delts",
"howTo": "Raise light dumbbells to shoulder height at a 45-degree angle between front and side. Lower, then raise straight out to the sides. Alternate the two angles each rep. For exact form, follow the P90X video.",
"alternatives": [
"Back Flys",
"Pour Flys",
"Fly-Row Presses",
"Dumbbell Rear Delt Fly",
"In & Out Shoulder Flys",
"Seated Bent-Over Rear Delt Fly"
],
"uses": 1
},
{
"name": "Upright Cable Row (Shoulders)",
"category": "Shoulders",
"equipment": "CBL",
"type": "strength",
"muscles": "Side delts, traps",
"howTo": "Stand facing a low cable with a straight bar or rope. Pull it up to chest height, leading with your elbows out to the sides. Lower slowly.",
"alternatives": [
"Scarecrows",
"Upright Rows",
"Slo-Mo Throws",
"Fly-Row Presses"
],
"uses": 1
},
{
"name": "Upright Rows",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Side delts, traps",
"howTo": "Hold a bar or dumbbells in front of your thighs with hands about shoulder-width apart. Pull the weight up to chest height, leading with your elbows. Lower slowly; stop lower if your shoulders pinch.",
"alternatives": [
"Scarecrows",
"Slo-Mo Throws",
"Fly-Row Presses",
"Upright Cable Row (Shoulders)"
],
"uses": 1
},
{
"name": "Weighted Circles",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Delts",
"howTo": "Hold light dumbbells with your arms straight out to the sides. Make small circles forwards for half the set, then backwards. Keep your arms at shoulder height.",
"uses": 1
},
{
"name": "Weighted T-Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Rear delts, mid-traps",
"howTo": "Lie face down on an incline bench or hinge forward, holding light dumbbells. Raise your arms straight out to the sides into a T shape, squeezing your shoulder blades. Lower slowly.",
"alternatives": [
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise",
"Machine Lateral Raise"
],
"uses": 1
},
{
"name": "Y-Raise",
"category": "Shoulders",
"equipment": "DB",
"type": "strength",
"muscles": "Lower traps, rear delts",
"howTo": "Lie face down on an incline bench with light dumbbells hanging down. Raise your arms up and out into a Y shape, thumbs pointing up. Lower slowly.",
"alternatives": [
"Weighted T-Raise",
"Side Lateral Raise",
"Dumbbell Front Raise",
"Dumbbell Lateral Raise",
"Side-Angle DB Lateral Raise",
"Cable Lateral Raise"
]
},
{
"name": "Z Press",
"category": "Shoulders",
"equipment": "BB",
"type": "strength",
"muscles": "Delts, triceps, core",
"howTo": "Sit on the floor with legs straight out and the bar at your collarbone. Press it overhead without leaning back, keeping your core braced. Lower slowly; use lighter weight than a standing press.",
"alternatives": [
"Arnold Press",
"Pike Presses",
"Fly-Row Presses",
"Deep Swimmer’s Presses",
"Dumbbell Shoulder Press",
"Alternating Shoulder Presses"
]
},
{
"name": "Aerial Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, flexibility, core",
"howTo": "Yoga using a fabric hammock hung from the ceiling to support poses and inversions. Learn with an instructor first. Log the session length."
},
{
"name": "Animal Flow Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, mobility, coordination",
"howTo": "Ground-based movements inspired by animal crawls, flowing from one to the next. Move slowly until the patterns feel natural. Log the session length."
},
{
"name": "Ashtanga Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, flexibility, endurance",
"howTo": "A set sequence of poses linked with breath, done in the same order every time. It's physically demanding, so build up gradually. Log the session length."
},
{
"name": "Bhakti Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Relaxation, focus",
"howTo": "A devotional practice built around chanting and meditation more than physical poses. Join in at your own comfort. Log the session length."
},
{
"name": "Bikram Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, endurance",
"howTo": "A set series of 26 poses in a room heated to about 40°C. Drink plenty of water and rest if you feel dizzy. Log the session length."
},
{
"name": "Chair Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Mobility, balance",
"howTo": "Yoga done seated or using a chair for support. Ideal for limited mobility or recovery. Log the session length."
},
{
"name": "Core Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Core, balance",
"howTo": "Yoga focused on strengthening your core through holds, planks and balance poses. Keep breathing steadily during holds. Log the session length."
},
{
"name": "Functional Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Mobility, strength",
"howTo": "Yoga built around everyday movement and joint health rather than set poses. Work within a comfortable range. Log the session length."
},
{
"name": "Gentle Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, relaxation",
"howTo": "Slow, easy poses with plenty of support and rest. Never push into pain. Log the session length."
},
{
"name": "Hatha Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, balance",
"howTo": "A slower-paced class holding basic poses with focused breathing. A good starting point for beginners. Log the session length.",
"popular": true
},
{
"name": "Integral Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, relaxation",
"howTo": "A gentle style combining poses, breathing, relaxation and meditation. Move at your own pace. Log the session length."
},
{
"name": "Iyengar Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Alignment, flexibility, strength",
"howTo": "Precise poses held for longer, often using blocks, straps and bolsters. Focus on getting the alignment right rather than going deep. Log the session length."
},
{
"name": "Jnana Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Focus, reflection",
"howTo": "A practice of study, reflection and meditation rather than physical poses. Sit comfortably for the session. Log the session length."
},
{
"name": "Kundalini Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Breath, core, flexibility",
"howTo": "Combines repeated movements, breathing exercises, chanting and meditation. Follow the teacher's breathing cues. Log the session length."
},
{
"name": "Mantra Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Breathing, focus",
"howTo": "Meditation using a repeated word or sound to focus the mind. Sit comfortably and breathe steadily. Log the session length."
},
{
"name": "Meditative Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Relaxation, focus",
"howTo": "Gentle poses paired with meditation and breath awareness. Keep your attention on your breathing. Log the session length."
},
{
"name": "Mindful Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Relaxation, focus",
"howTo": "Slow movement with close attention to how each pose feels. Move without judging yourself. Log the session length."
},
{
"name": "Mobility Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Joints, flexibility",
"howTo": "Yoga focused on moving each joint through its full range. Move slowly and smoothly. Log the session length."
},
{
"name": "Outdoor Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, balance",
"howTo": "Any style of yoga practised outside. Pick flat ground and adjust for the weather. Log the session length."
},
{
"name": "Pilates-Inspired Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Core, flexibility",
"howTo": "Yoga poses mixed with Pilates-style core work. Keep your core engaged and movements controlled. Log the session length."
},
{
"name": "Post-Natal Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Core, pelvic floor, mobility",
"howTo": "Gentle yoga for after birth, rebuilding core and pelvic floor strength. Check with your midwife or doctor before starting. Log the session length."
},
{
"name": "Power Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, endurance, flexibility",
"howTo": "A faster, more athletic vinyasa-style class. Expect to sweat, and take a rest pose whenever you need it. Log the session length.",
"popular": true
},
{
"name": "Pranayama (Breathwork)",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Breathing, relaxation",
"howTo": "Breathing exercises that control the pace and depth of your breath. Sit comfortably and stop if you feel light-headed. Log the session length."
},
{
"name": "Pre-Natal Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Mobility, breathing, relaxation",
"howTo": "Yoga adapted for pregnancy, avoiding deep twists and lying flat later on. Follow a qualified instructor and your midwife's advice. Log the session length."
},
{
"name": "Recovery Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, recovery",
"howTo": "Easy stretching and breathing designed to help you recover from training. Hold poses gently and breathe deeply. Log the session length."
},
{
"name": "Restorative Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Relaxation, flexibility",
"howTo": "A few poses held for several minutes each, fully supported by props. The goal is deep relaxation. Log the session length.",
"popular": true
},
{
"name": "Rocket Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, flexibility",
"howTo": "A fast-paced variation of Ashtanga with more freedom to modify poses. It includes arm balances and inversions, so skip any you're not ready for. Log the session length."
},
{
"name": "Senior Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Balance, mobility",
"howTo": "Gentle yoga for older adults, focused on balance, joint mobility and confidence. Use a chair or wall for support whenever you like. Log the session length."
},
{
"name": "Sivananda Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, relaxation",
"howTo": "A traditional class of twelve core poses with breathing and relaxation. The pace is calm and steady. Log the session length."
},
{
"name": "Stretch & Flow",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, mobility",
"howTo": "A light flowing session of stretches linked with breath. Ease into each stretch without bouncing. Log the session length."
},
{
"name": "Tantra Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Breathing, focus",
"howTo": "Combines breathing, meditation, visualisation and gentle poses. Move at your own pace. Log the session length."
},
{
"name": "Therapeutic Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Mobility, recovery",
"howTo": "Yoga adapted to help with a specific injury or condition. Work with a qualified teacher and stay within a pain-free range. Log the session length."
},
{
"name": "Vinyasa Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, strength, heart and lungs",
"howTo": "A flowing class moving from pose to pose in time with your breath. The sequence changes each class. Log the session length.",
"popular": true
},
{
"name": "Yin Yoga",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, joints",
"howTo": "Floor-based poses held for three to five minutes to gently stretch connective tissue. Relax into each pose without forcing. Log the session length.",
"popular": true
},
{
"name": "Yoga Nidra",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Relaxation, sleep",
"howTo": "A guided relaxation done lying down, sometimes called yogic sleep. Follow the voice and let your body rest completely. Log the session length."
},
{
"name": "Yoga Sculpt",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Strength, heart and lungs",
"howTo": "Vinyasa yoga with light hand weights and strength moves added in. Keep the weights light enough to hold good form. Log the session length."
},
{
"name": "Yoga X",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Flexibility, balance, strength",
"howTo": "The P90X yoga session: a long flow of strength poses, balance work and stretching. Go at your own level and use blocks or bend your knees where needed. Log the session length.",
"alsoCalled": [
"YogaX",
"Yoga X (Full Session)"
],
"uses": 2,
"popular": true
},
{
"name": "Yoga for Back Care",
"category": "Yoga",
"equipment": null,
"type": "session",
"muscles": "Back, core, hips",
"howTo": "Gentle poses to mobilise and strengthen your back and the muscles that support it. Stop any pose that causes sharp pain. Log the session length."
}
];
/* TrackMate 5 names and what they are called now: used when importing old history. */
const TM_OLD_EXERCISE_NAMES = {
"Bent-Over Barbell Rows": "Bent-Over Barbell Row",
"Rear Delt Cable Fly (Face-Pull Style)": "Rear Delt Cable Fly (Face Pull Style)",
"Rear Delt Bent-Over Flys": "Dumbbell Rear Delt Fly",
"Rear Delt Fly - Dumbbell": "Dumbbell Rear Delt Fly",
"Rear Delt Fly": "Dumbbell Rear Delt Fly",
"Russian Twists (Weighted)": "Weighted Russian Twist",
"Weighted Russian Twists": "Weighted Russian Twist",
"Weighted Seated Russian Twists": "Weighted Russian Twist",
"Reverse Crunches": "Reverse Crunch",
"Stair Climber / Stairmaster": "Stair Climber",
"Incline Walk": "Incline Treadmill Walk",
"Barbell Shrugs": "Barbell Shrug",
"Front Barbell Shrugs": "Barbell Shrug",
"Farmer’s Carry (Heavy)": "Farmer's Carry (Heavy)",
"Heavy Farmer Carry": "Farmer's Carry (Heavy)",
"Farmer’s Carries": "Farmer's Carry",
"Zottman Curls": "Zottman Curl",
"Kickbacks": "Glute Kickback",
"Glute Kickbacks": "Glute Kickback",
"Cable Kickbacks": "Cable Glute Kickback",
"Cable Glute Kickbacks": "Cable Glute Kickback",
"Side Cable Kickbacks": "Side Cable Kickback (Abduction)",
"Side Cable Kickbacks (Abduction)": "Side Cable Kickback (Abduction)",
"Elliptical Trainer": "Cross Trainer (Elliptical)",
"Cross Trainer": "Cross Trainer (Elliptical)",
"Box Jumps": "Box Jump",
"Incline Press": "Incline Press (Barbell or Dumbbell)",
"Incline Barbell or Dumbbell Press": "Incline Press (Barbell or Dumbbell)",
"Incline Press (Dumbbell or Barbell)": "Incline Press (Barbell or Dumbbell)",
"Barbell Bench Press (Medium Grip)": "Barbell Bench Press",
"Incline Bench Press": "Incline Barbell Bench Press",
"Flat Dumbbell Press": "Dumbbell Bench Press",
"Incline Dumbbell Bench Press": "Incline Dumbbell Press",
"Incline Dumbbell Chest Press": "Incline Dumbbell Press",
"Chest Press (Machine)": "Chest Press Machine",
"Machine Chest Press": "Chest Press Machine",
"Pec Deck / Chest Fly Machine": "Pec Deck",
"Pec Deck / Machine Flyes": "Pec Deck",
"Cable Fly (High to Low)": "Cable Chest Fly (High to Low)",
"Cable Flyes (High to Low)": "Cable Chest Fly (High to Low)",
"Cable Flyes (Low to High)": "Cable Chest Fly (Low to High)",
"Incline Chest Fly (DB)": "Incline Dumbbell Fly",
"Incline DB Chest Fly": "Incline Dumbbell Fly",
"Standard Push-Ups": "Push-Up",
"Push-Ups": "Push-Up",
"Decline Push-Ups": "Decline Push-Up",
"Dips (Chest Variation)": "Dips (Chest Focus)",
"Clap or Plyo Push-Ups": "Plyo Push-Up",
"Plyo Push-Ups": "Plyo Push-Up",
"Heavy Pants (DB)": "Heavy Pants",
"Romanian Deadlift": "Barbell Romanian Deadlift",
"Trap-Bar Deadlift": "Trap Bar Deadlift",
"Pull-Ups (Assisted if needed)": "Pull-Up",
"Pull-Ups": "Pull-Up",
"Chin-Ups": "Chin-Up",
"Lat Pulldown - Wide Grip": "Lat Pulldown (Wide Grip)",
"Wide-Grip Lat Pulldown": "Lat Pulldown (Wide Grip)",
"Lat Pulldown - Close Grip": "Lat Pulldown (Close Grip)",
"Chest-Supported Row": "Chest-Supported Dumbbell Row",
"Seated Row Machine": "Machine Row",
"Horizontal Row (Cable)": "Seated Cable Row",
"One-Arm Cable Row": "Single-Arm Cable Row",
"Face Pulls": "Face Pull",
"Rope Face Pull": "Face Pull",
"Back Extension / Hyperextension": "Back Extension",
"Lower Back Extensions": "Back Extension",
"Lower Back Hyperextensions": "Back Extension",
"Deadlift Squats (DB)": "Deadlift Squats",
"Overhead Barbell Press": "Overhead Press",
"Lateral Raise": "Dumbbell Lateral Raise",
"DB Lateral Raise": "Dumbbell Lateral Raise",
"Dumbbell Lateral Raises": "Dumbbell Lateral Raise",
"Front Raise - Dumbbell": "Dumbbell Front Raise",
"Front Dumbbell Raise": "Dumbbell Front Raise",
"Dumbbell Front Raises": "Dumbbell Front Raise",
"Rear Delt Fly - Machine": "Machine Rear Delt Fly",
"Reverse Machine Flyes": "Machine Rear Delt Fly",
"Rear Delt Machine": "Machine Rear Delt Fly",
"Cable Rear Delt Fly": "Rear Delt Cable Fly",
"Rear-Delt Cable Fly": "Rear Delt Cable Fly",
"Back Flys (DB)": "Back Flys",
"Lawnmowers (DB)": "Lawnmowers",
"Seated Bent-Over Back Flys": "Seated Bent-Over Rear Delt Fly",
"Seated Bent-Over Rear Delt Raises": "Seated Bent-Over Rear Delt Fly",
"Barbell Squat": "Back Squat",
"Front Squats (Goblet)": "Goblet Squat",
"One-Legged Leg Press": "Single-Leg Press",
"Step-ups": "Step-Up",
"Seated Hamstring Curl": "Seated Leg Curl",
"Lying Hamstring Curl": "Lying Leg Curl",
"Leg Extensions": "Leg Extension",
"Standing Calf Raises": "Standing Calf Raise",
"Thigh Abduction": "Hip Abduction Machine",
"Thigh Abductor": "Hip Abduction Machine",
"Thigh Adduction": "Hip Adduction Machine",
"Band Lateral Walks": "Resistance Band Lateral Walk",
"Dumbbell Bicep Curls": "Dumbbell Curl",
"Standing Bicep Curls": "Dumbbell Curl",
"Preacher Curls": "Preacher Curl",
"Hammer Curls": "Hammer Curl",
"Reverse Barbell Curls": "Reverse Barbell Curl",
"Skull Crushers - Dumbbell": "Skull Crusher (Dumbbell)",
"Cable Tricep Pushdown - Rope": "Cable Tricep Pushdown (Rope)",
"Rope Triceps Pushdown": "Cable Tricep Pushdown (Rope)",
"Rope Pushdowns": "Cable Tricep Pushdown (Rope)",
"Triceps Rope Pushdown": "Cable Tricep Pushdown (Rope)",
"Rope Pressdown": "Cable Tricep Pushdown (Rope)",
"Cable Tricep Pushdown - Bar": "Cable Tricep Pushdown (Bar)",
"Single-Arm Cable Extension": "Tricep Pushdown (Single Arm)",
"Cable Kickback": "Cable Tricep Kickback",
"Bench Dips": "Bench Dip",
"Dead Bugs": "Dead Bug",
"Hanging Leg Raises": "Hanging Leg Raise",
"Leg Raise": "Lying Leg Raise",
"Ab-Wheel Rollout": "Ab Wheel Rollout",
"Woodchopper - Cable": "Cable Woodchop",
"Cable Woodchoppers": "Cable Woodchop",
"YogaX": "Yoga X",
"Yoga X (Full Session)": "Yoga X",
"Walking Lunges (DB)": "Dumbbell Walking Lunge",
"Walking Dumbbell Lunge": "Dumbbell Walking Lunge",
"Leg Extensions (Slow Tempo)": "Leg Extension (Slow)",
"Lat Pulldowns": "Lat Pulldown",
"Romanian Deadlift (DB)": "Dumbbell Romanian Deadlift",
"Hip Thrusts (Weighted)": "Hip Thrust (Weighted)",
"Seated DB Shoulder Press": "Seated Dumbbell Shoulder Press",
"Overhead Triceps Extension (Rope)": "Overhead Rope Tricep Extension",
"Overhead Rope Extension": "Overhead Rope Tricep Extension",
"Lying Triceps Extensions (Dumbbell)": "Lying Tricep Extension (Dumbbell)",
"Cable Pushdowns": "Tricep Pushdown",
"Triceps Pushdowns": "Tricep Pushdown",
"Dumbbell Bulgarian Split Squat": "Bulgarian Split Squat (Dumbbell)"
};
