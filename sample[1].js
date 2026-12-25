const SAMPLE = {
 title:"Ang Huling Pandesal", aral:"Ang pagbibigay ay hindi nasusukat sa dami.",
 hook:"Isa na lang ang pandesal... at dalawa silang gutom.",
 story:"Bumili si Nilo ng huling pandesal. Nakita niya si Lola Iska na walang almusal, kaya hinati niya ito.",
 ending:"Kinabukasan, may mainit na tsokolate nang naghihintay sa kanya.",
 characters:[{name:"Nilo",description:"8-year-old Filipino boy, round face, short black hair with a cowlick, yellow T-shirt, blue shorts, brown slippers"},
  {name:"Lola Iska",description:"70-year-old Filipino woman, kind wrinkled face, gray hair in a bun, green floral house dress"}],
 scenes:[
  [["Nilo"],"Isa na lang ang pandesal... at gutom na gutom si Nilo.","Nilo clutching one warm pandesal at a small bakery at dawn","Slow push-in; Nilo sniffs the bread; steam rises"],
  [["Nilo"],"Pauwi na siya nang biglang kumalam ang kanyang tiyan.","Nilo walking down a quiet barangay street","Tracking shot; he holds his tummy; leaves drift"],
  [["Lola Iska"],"Sa tapat ng bahay, nakaupo si Lola Iska. Walang almusal.","Lola Iska sitting by her gate beside an empty cup","Gentle zoom; she sighs; laundry sways"],
  [["Nilo","Lola Iska"],"Tiningnan niya ang tinapay. Saka niya ito hinati.","Nilo breaking the pandesal in half in front of Lola Iska","Close-up tilting up; crumbs fall; morning light grows"],
  [["Nilo","Lola Iska"],"\"Hati po tayo, Lola,\" sabi niya.","Nilo offering half the bread to a smiling Lola Iska","Slow orbit; she accepts with teary eyes; birds fly past"],
  [["Nilo","Lola Iska"],"Kinabukasan, may tsokolate nang naghihintay sa kanya.","Lola Iska serving hot chocolate to Nilo at her doorstep","Pull back; steam swirls; they laugh together"],
  [["Nilo","Lola Iska"],"Ang kabutihang hinati, lalong dumarami.","Nilo and Lola Iska sharing breakfast under a golden sunrise","Crane up; they wave; sunlight flares softly"]
 ].map(([characters,narration,imagePrompt,videoPrompt])=>({duration:6,characters,narration,imagePrompt,videoPrompt}))
};
