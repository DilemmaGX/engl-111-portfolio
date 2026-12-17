export type Block = { kind: "p" | "added" | "list"; text: string };

export type Piece = {
  id: "ma2" | "sa4" | "sa1";
  heading: string;
  thesis: string;
  meta: string[];
  blocks: Block[];
  reflections: string[];
  cites: string[];
  addedNote?: string;
  words?: number;
};

export const PIECES: Piece[] = [
  {
    "id": "ma2",
    "heading": "Who gets to read the body",
    "thesis": "Three texts make a body do the work of a class. The person who can read it decides what it means.",
    "meta": [
      "Major assignment 2",
      "2,262 words",
      "Revised here"
    ],
    "blocks": [
      {
        "kind": "p",
        "text": "Two books here disagree about what a definition of the South is made of. An argument can be answered. A reading of a body cannot. In As I Lay Dying and in the two O'Connor stories I am using, a definition arrives as that kind of reading: someone looks at a leg, a shirt, a pair of ankles, and says what kind of person is standing there. My argument is that each text gives the power to define to a character who can read a body and be believed, then turns that power on the reader, who has been practicing the same kind of reading all along."
      },
      {
        "kind": "p",
        "text": "Cash Bundren builds his mother's coffin on the bevel and says so before he says anything else: \"I made it on the bevel\" (Faulkner 53). Thirteen numbered reasons follow. Most of them are carpentry. Then the list turns:"
      },
      {
        "kind": "list",
        "text": "1. Except."
      },
      {
        "kind": "list",
        "text": "2. A body is not square like a crosstie."
      },
      {
        "kind": "p",
        "text": "At the end of the list:"
      },
      {
        "kind": "list",
        "text": "1. It makes a neater job."
      },
      {
        "kind": "p",
        "text": "The list makes the decision look like reasoning. Cash measures his mother the way he would measure a set of joints, and the comedy comes from that care being entirely sincere. Addie supplies the theory from inside her one chapter. The word love, she says, is \"like the others,\" \"just a shape to fill a lack\" (Faulkner 116)."
      },
      {
        "kind": "p",
        "text": "Her chapter arrives after her death. The voice that tells the reader a word is a shape that fills a lack has already stopped being able to answer. The book's clearest account of definition comes from the one body in it that cannot be read back. What she leaves behind is a household that spends the rest of the novel turning her into a record. Cash builds the box to a specification, Anse weighs what a doctor would cost, and the family keeps walking. The word she distrusted is the one they keep using."
      },
      {
        "kind": "p",
        "text": "Cash's leg gets the same treatment. Nobody sends for a doctor. Darl reports what the family does without commenting on it: \"We loosen the splints and pour the cement over his leg, slow\" (Faulkner 142). The cement burns the leg black, and at Gillespie's the men break it off with a flat iron and a hammer. Anse says, \"I just aimed to help him\" (152). His reason comes earlier, in the wagon. They should have left Cash at Armstid's, but \"she wouldn't have us beholden,\" he says of Addie (132). To be beholden is to be somebody's tenant. The sentence is about credit and about grief at once. Anse keeps the family's name clear and Cash loses the leg."
      },
      {
        "kind": "p",
        "text": "The grandmother in \"A Good Man Is Hard to Find\" dresses for the same kind of reading. She pins \"a purple spray of cloth violets containing a sachet\" at her neckline so that \"in case of an accident, anyone seeing her dead on the highway would know at once that she was a lady\" (O'Connor, \"Good Man\" 11). She wants the dress to speak before anyone speaks to her. When the car turns over and the Misfit walks down the embankment, she tries the vocabulary she has. He is a good man. She offers him her son's extra shirt."
      },
      {
        "kind": "p",
        "text": "The Misfit's body refuses her reading in advance. He has no shirt or undershirt, his jeans are too tight, his ankles are red and thin above tan and white shoes, and he wears \"silver-rimmed spectacles that gave him a scholarly look\" (O'Connor, \"Good Man\" 21). O'Connor gives him the attention the grandmother gives a stranger. The shirt comes back. Bobby Lee drags Bailey's yellow shirt with the blue parrots out of the woods, the Misfit puts it on, and \"the grandmother couldn't name what the shirt reminded her of\" (26). She has spent her life naming people by their clothes; the one garment that would prove her right produces nothing."
      },
      {
        "kind": "p",
        "text": "The narrator hands the reader that shirt before the grandmother can name it. A reader who has been laughing at her for two pages is already holding the evidence she cannot use. O'Connor does not let the joke land on her alone. The parrot shirt is Bailey's, so the garment the grandmother cannot place belongs to her own son, and her system has no slot for him either. He is a father, a driver, a man with a temper, and none of that is readable in yellow cloth."
      },
      {
        "kind": "added",
        "text": "The reader is put in the same position earlier than I used to admit. The story gives us the same clues the grandmother mishandles: the cloth violets she pins at her neckline, the dress itself, the spectacles, and later the shirt. We follow her readings and often laugh before we notice that we are making the same kind of claim about what a person's surfaces reveal. The story puts us inside the habit as well as outside it: we can see her mistakes and still share her method."
      },
      {
        "kind": "p",
        "text": "\"Good Country People\" gives the same test to a woman who thinks she is the one doing the reading. Hulga has a doctorate, a wooden leg, and a plan to see through the Bible salesman. The leg gets a description of its own: \"an ugly jointure where it was attached to the stump\" (O'Connor, \"Good Country People\" 193). Jointure also means the property settled on a widow; the adjective carries a legal sense along with the physical one. Pointer asks, \"Where does your wooden leg join on?\" (188), takes it off \"as tenderly as if it were a real one\" (193), and sets it where she cannot reach it. \"Leave it off for a while. You got me instead.\" Without it she feels \"entirely dependent on him.\""
      },
      {
        "kind": "p",
        "text": "His confession sounds like theology. Mrs. Hopewell's world would hear it that way, since she divides everyone into \"good country people\" and trash (O'Connor, \"Good Country People\" 170-71). What he says is closer to a statement about class: \"you ain't so smart. I been believing in nothing ever since I was born!\" (195). A man who believes in nothing has nothing to lose. He has just taken the only thing she owned that could be priced. He also tells her that \"Pointer ain't really my name. I use a different name at every house I call at\" (195). The one who does the appraising has no fixed name. The people he appraises keep theirs."
      },
      {
        "kind": "p",
        "text": "These books run on white bodies, and they need one body that is never appraised. In As I Lay Dying blackness enters as a comparison. Vardaman watches Cash's leg turn black under the cement and says, \"Your foot looks like a nigger's foot, Cash\" (Faulkner 152). A few lines later he says it about Jewel's burned back: \"Your back looks like a nigger's, Jewel\" (153). This is the child who decides his mother is a fish, so he means the comparison literally. The novel uses it structurally: it needs a measure for injury and for skin, and it finds one in a person who never appears."
      },
      {
        "kind": "p",
        "text": "O'Connor makes the same move visible. On the drive the grandmother points at \"a Negro child standing in the door of a shack\" and says, \"Oh look at the cute little pickaninny!\" Then, \"Wouldn't that make a picture, now?\" (O'Connor, \"Good Man\" 12). Then: \"If I could paint, I'd paint that picture.\" The child waves. The next sentence is \"The children exchanged comic books.\" By the end of the story the mother and children have been led into the woods to be shot, and the grandmother is shot in the ditch with the Misfit's face close to hers. She practiced that look on a child in a doorway. On the last page it is being practiced on her."
      },
      {
        "kind": "p",
        "text": "The child's wave is the one act in the story that does not ask to be interpreted. The wave makes no claim about class, and the narrator does not gloss it. The children go back to their comic books. Two paragraphs later the grandmother is using the same child as a picture, and a page after that, the family is in the ditch. The wave stays in the story as the smallest thing the accounting has no line for."
      },
      {
        "kind": "p",
        "text": "Yaeger's Dirt and Desire announces its project in its subtitle: Reconstructing Southern Women's Writing, 1930–1990. That tradition runs across black and white women writers, and the grotesque body is its common property (Yaeger). If the grotesque is shared, the question is why it keeps settling on white bodies. In these texts the white body is available for reading because the black body has been turned into scenery. Hale's Making Whiteness covers the decades when the settlement was made. Its argument is that whiteness in the segregated South was manufactured, and that the manufacturing was public (Hale)."
      },
      {
        "kind": "p",
        "text": "Put together, the three books explain how the figure became available. Cook writes a history of a literary type, Yaeger a history of a shared body, Hale a history of a racial surface (Cook; Yaeger; Hale). Each account explains why the figure keeps returning. What the fiction adds is a price, and the price falls on the person whose body is being read."
      },
      {
        "kind": "p",
        "text": "A poor white body can carry a verdict about the region without appearing to raise the question of race. That is what makes the figure useful to writers who want a regional truth that looks human. Because the figure is white, its failure cannot be pushed onto anyone else. Because it is poor, the failure shows on the surface. Cook's chapter on Faulkner is titled \"Faulkner's celebration of the poor white paradox,\" and the paradox is structural (Cook 39-63). The same body can prove the South degraded or prove it authentic, depending on who holds the pen, and the figure itself cannot answer."
      },
      {
        "kind": "p",
        "text": "In the rural South of the 1920s and 1930s, cotton tenancy and the crop-lien system made a family's standing a matter of what it owed. The Agricultural Adjustment Act of 1933 paid landowners to take acreage out of production and pushed tenants off the land. The Southern Tenant Farmers' Union formed in Arkansas in 1934. A family in that position could be counted and described. It could not answer."
      },
      {
        "kind": "p",
        "text": "Social workers and New Deal photographers treated the rural poor as a population to be surveyed; a survey defines by deciding which facts about a household count. Cash's inventory is that impulse before the agencies exist, with one difference: the family keeps the record, and keeping it turns a report into mourning. By 1941 the outsider's inventory had a famous example: two visitors published a book about three tenant families in Alabama, Agee and Evans's Let Us Now Praise Famous Men (Agee and Evans)."
      },
      {
        "kind": "p",
        "text": "O'Connor's own account of her grotesques is the strongest objection to all of this. In \"Some Aspects of the Grotesque in Southern Fiction\" she writes that the South \"is hardly Christ-centered\" and \"is most certainly Christ-haunted,\" and that southern writers keep returning to freaks because they still recognize one (O'Connor, \"Some Aspects\"). That explains why the figures are large. It does not explain why they are priced. A shock aimed at unbelief should fall wherever unbelief is; here it keeps falling on people who cannot afford a doctor. The story is more careful than my argument needs. The Misfit talks about Jesus more than the grandmother does. Her last gesture, calling him one of her own children (27), is the one moment when she stops reading a body for its class."
      },
      {
        "kind": "p",
        "text": "O'Connor could claim that moment as the correction arriving. It arrives after the shirt has been read and the family has been shot, and it costs the grandmother everything she had saved."
      },
      {
        "kind": "added",
        "text": "If the reader has been doing the same kind of reading all along, the grandmother's death cannot settle the question on its own. The story has shown her reading the shirt wrong and the Misfit's skin right, and the reader has watched with the same confidence in signs. The reader's authority turns out to be the same act of reading bodies that the stories have been exposing, and by the last page it has not been cleared of its cost. A reader who closes the essay confident in the ability to read bodies has learned only what the characters fail to learn."
      },
      {
        "kind": "p",
        "text": "The question the course asks is who gets to define the South, and these books answer it in a way that is hard to use. Nobody in them holds a definition for long. Anse's authority over his family rests on a God he does not name and a debt he will not admit. The grandmother's rests on clothes. Pointer's rests on a name he throws away. The authority to define passes through the hands of people who cannot keep it, which is how the books can hand it to a reader without anyone noticing."
      },
      {
        "kind": "p",
        "text": "So who gets to define the South? In these books, whoever can read a body and be believed. Anse has that authority over his family. The grandmother has it over strangers, Pointer over Hulga, the narrator over all of them. Every definition in these texts has a payer: Cash's leg, Addie's coffin, Hulga's leg, the child in the doorway who waves and gets no answer. Cash's list is funny, and the laugh comes before anyone notices the agreement it asks for. Laughing at the grandmother is also a reading of her class. I finish these books with the same confidence the characters had that a body can be read, and with the same seat at the end of the line."
      }
    ],
    "reflections": [
      "The submitted essay had a sentence I still like: “A reader who has been laughing at her for two pages is already holding the evidence she cannot use.” It sat at the edge of the argument without doing much work. Jerry Li’s peer review named the problem: the reader’s role, he wrote, “only becomes clear in the conclusion,” and he asked how the reader actually judges the characters. I added a paragraph directly after that sentence. It starts, “The reader is put in the same position earlier than I used to admit,” and goes on to show that the story gives us the same clues the grandmother mishandles. The new paragraph keeps the reader inside the history of reading bodies instead of placing the reader above it.",
      "The second added paragraph, placed before the conclusion, makes the cost explicit: “The reader’s authority turns out to be the same act of reading bodies that the stories have been exposing, and by the last page it has not been cleared of its cost.” Writing it tested my inquiry and research skills, because I had to bring Cook, Yaeger, and Hale into the argument without flattening their differences. It also tested argumentation in the sense the course uses: I gave up the safer claim that the books simply hand over the power to define, and argued that the handover implicates the reader. In the opening paragraph I changed the thesis from “hands the reader the same power at the end” to “turns that power on the reader, who has been practicing the same kind of reading all along.” Revision meant adding enough to make the claim visible and then stopping, and correcting the spellings of “physical” and “correction,” which I had missed in the submitted draft. I still find it hard to know when a paragraph has done enough. My next revision will try to make the reader’s judgment visible in the opening paragraph, not only after the scene with the shirt."
    ],
    "cites": [
      "Agee, James, and Walker Evans. Let Us Now Praise Famous Men. Houghton Mifflin, 1941.",
      "Cook, Sylvia Jenkins. From Tobacco Road to Route 66: The Southern Poor White in Fiction. U of North Carolina P, 1976.",
      "Faulkner, William. As I Lay Dying. 1930. Corrected and reset ed., Random House, 1964. Internet Archive, archive.org/details/asilaydying0000will_f7w3.",
      "Hale, Grace Elizabeth. Making Whiteness: The Culture of Segregation in the South, 1890–1940. Pantheon, 1998.",
      "O'Connor, Flannery. \"A Good Man Is Hard to Find.\" 1953. A Good Man Is Hard to Find and Other Stories, Harvest/HBJ, 1977, pp. 9–29.",
      "O'Connor, Flannery. \"Good Country People.\" 1955. A Good Man Is Hard to Find and Other Stories, Harvest/HBJ, 1977, pp. 169–96.",
      "O'Connor, Flannery. \"Some Aspects of the Grotesque in Southern Fiction.\" Mystery and Manners: Occasional Prose, edited by Sally and Robert Fitzgerald, Farrar, Straus and Giroux, 1969, pp. 36–50.",
      "Yaeger, Patricia. Dirt and Desire: Reconstructing Southern Women's Writing, 1930–1990. U of Chicago P, 2000."
    ],
    "addedNote": "Two paragraphs added: one on the reader’s judgment after the shirt scene, and one on what that judgment costs the reader.",
    "words": 2263
  },
  {
    "id": "sa4",
    "heading": "Proof on the skin",
    "thesis": "The 1994 film keeps Rice’s dialogue and adds a cut, and the cut turns a claim about power into a demonstration of it.",
    "meta": [
      "Short assignment 4",
      "831 words",
      "Revised here"
    ],
    "blocks": [
      {
        "kind": "p",
        "text": "Rice stages the scene as a duel in which no one touches anyone. Claudia lets a bunch of white chrysanthemums fall and asks, \"Which of you did it? Which of you made me what I am?\" (84). Lestat answers with another question: \"What you are? And would you be something other than what you are!\" (84). She climbs into a chair and curls up \"like the most helpless child,\" but \"there was nothing helpless about her stare\" (84). The power here is spoken. \"It's my power,\" Lestat says (84), then \"I can undo what I did. Both to you and to him\" (85). He threatens to break her \"in a thousand pieces\" (85). Her existence depends on his word."
      },
      {
        "kind": "p",
        "text": "The film keeps the question and the answer but puts a body between them. Lestat has already called her \"mad\" and said she \"pollutes the very house we live in\" (00:50:36-00:50:42). She asks, \"Which one of you made me the way I am?\" (00:51:21). He replies, \"What you are? A vampire gone insane, that pollutes its own bed!\" (00:51:23-00:51:28). She asks what happens if she cuts her hair again; he says it will grow back (00:51:28-00:51:32). Then she cuts him. The scissors open his cheeks, the skin closes almost at once, and he grabs her throat and pushes her away (00:51:44-00:51:52). Only then does she ask, \"How did you do it?\" (00:51:52). The camera gives Claudia and the audience the same evidence."
      },
      {
        "kind": "added",
        "text": "The body is not new to the scene. Rice's Lestat is already physically present, already stronger, already close enough to touch. What is new is that the body has to be negotiated. Claudia has to choose a target, place the blade, and accept the reply, and that negotiation is what the novel does in speech. The film has not added violence to a verbal argument. It has converted the argument's terms into physical ones, so that the audience watches the reasoning happen in a face."
      },
      {
        "kind": "p",
        "text": "The change alters the argument. Rice's Lestat can claim to have made Claudia because he can claim to unmake her. The film omits \"I can undo what I did.\" It keeps \"It's in my power\" (00:51:57) and \"You'd be dead now if I hadn't\" (00:52:08), a claim about authorship. The violence is bounded: a cut that heals, a hand at the throat that does not kill. Power is biological and finite. The film gains a materialist clarity about vampirism as an irreversible condition. It loses the horror of conditional existence."
      },
      {
        "kind": "p",
        "text": "The film changes who asks. Rice's Lestat asks whether Claudia would be \"something other than what you are\" (84), which leaves her desire open. The film's Lestat answers, \"A vampire gone insane\" (00:51:25). That is a diagnosis. \"Insane\" makes her demand a symptom, and \"pollutes\" makes her a contaminant. The film has prepared this reading: before she asks anything, Lestat says \"She's mad!\" and \"She pollutes the very house we live in!\" (00:50:36-00:50:42). Rice's Claudia is \"icy\" and \"heartless\" (85), a researcher who studies Lestat \"as if he were a puppet on strings\" (84). The film's Claudia lunges at her maker and has to be stopped. The adaptation gives the girl a weapon and takes away her authority as a questioner."
      },
      {
        "kind": "p",
        "text": "The ending completes the shift. Rice ends with Lestat leaving and Claudia turning to \"books of the occult\" (85). The film moves to the porch, where Louis explains that she will never grow old or die, and she says, \"I shall never, ever grow up\" (00:52:53). She asks one more question, \"Tell me how it came to be that I am this... thing\" (00:53:04-00:53:09), but the scene has moved to comfort. For a 1994 prestige-horror audience, the star bodies of Cruise and Pitt make vampirism a spectacle. The gain is emotional access and visual immediacy. The cost is Rice's cold, philosophical Claudia."
      },
      {
        "kind": "added",
        "text": "The objection is that dialogue in a film is expensive, that the camera can only photograph what it can see, and that a cut throat is what an audience is paying for. This may be part of it. The evidence against that explanation is the wound. A cut made for spectacle does not close on camera; it bleeds, and the audience is given time to register it. Jordan gives Lestat a wound that behaves like damage and then removes the damage, which is a decision about the rules of the world, and nothing in the scene requires it."
      },
      {
        "kind": "p",
        "text": "The cut is an interpretation. By making Lestat's power visible and irrefutable, the film argues that power is a fact of the body. By calling Claudia insane, it argues that the demand to know that fact is pathology. The adaptation loses the novel's most radical thought: that the maker's power includes the power to unmake, and that the creature's question is the beginning of freedom. What the film cannot show is a maker who might take the gift back. That possibility is what Rice's Claudia asks about, and the film has closed it off."
      }
    ],
    "reflections": [
      "The submitted essay opened with the film’s fidelity: “Neil Jordan’s 1994 film of Anne Rice’s Interview with the Vampire keeps the novel’s central exchange almost word for word, then hands Claudia a pair of scissors.” That opening made the essay sound like a comparison of adaptation decisions, and I spent early paragraphs defending the film’s cleverness. In revision I cut the opening and put the thesis at the front. I also added a paragraph saying the body was already in the scene and that the film converts the novel’s speech into something the audience watches happen on a face. The new sentence I am most committed to is about the wound: “A cut made for spectacle does not close on camera; it bleeds, and the audience is given time to register it.”",
      "That sentence came from watching the shot again. The camera stays with the wound long enough for the audience to register it, and that timing connects the film’s appeal to the horror of a body that can be described and priced. Rhetorical awareness mattered in the counterargument paragraph, where I answer a reader who says the scene cuts dialogue for time. Argumentation mattered when I named the evidence that would count against my reading rather than asserting that the film is cleverer than the novel. Revision mattered most in what I removed: the opening paragraph, which had framed the essay as a gains-and-losses comparison, and the misspellings that went with it. I also corrected “thoght” in the last paragraph. My next essay will start closer to the claim; I want to reach it before spending a paragraph setting up a comparison."
    ],
    "cites": [
      "Interview with the Vampire. Directed by Neil Jordan, screenplay by Anne Rice, Geffen Pictures, 1994.",
      "Rice, Anne. Interview with the Vampire. 1976. ENGL 111 Course Readings, University of Washington, 2026. PDF."
    ],
    "addedNote": "Two paragraphs added: one on the body the scene already had, one answering the obvious objection.",
    "words": 867
  },
  {
    "id": "sa1",
    "heading": "The corpse explains the words",
    "thesis": "Addie’s chapter sets words against doing, and then uses words to prove it, which is the argument.",
    "meta": [
      "Short assignment 1",
      "1,127 words",
      "Revised here"
    ],
    "blocks": [
      {
        "kind": "p",
        "text": "Addie Bundren's chapter is the part of As I Lay Dying that made me stop trusting the other narrators. She has been dead for several chapters by the time she speaks, and she is still the only one who tells us what words are really doing. She talks about words the way other people talk about the weather: they are everywhere and move through a room without touching anything. Names, promises, and words like \"mother\" and \"love\" are empty containers. Her body is rotting; the words were empty before the rot started. The trip to Jefferson becomes a test: can any word hold a person? None can, and the family keeps trying anyway, which is where the horror and the comedy both come from."
      },
      {
        "kind": "p",
        "text": "The passage comes after Addie has died and before the family crosses the river. The Bundrens are dragging her body to Jefferson because she asked to be buried with her own people, and Anse repeats that promise as if saying it enough times will make it true. Hers is the only chapter narrated by someone already dead, so the corpse gets to explain the words her family uses to justify the trip."
      },
      {
        "kind": "p",
        "text": "Her main idea is a simple contrast between speech and action. Words, she says, \"go straight up in a thin line, quick and harmless,\" while \"terribly doing goes along the earth, clinging to it.\" The upward line looks like prayer, at least the way Protestants picture it, and Addie reverses the values. Because the vertical line cannot touch anything, she calls it \"harmless\"; because people only meet on the ground, she calls the horizontal line \"terrible.\" The sentence moves the same way: clause after clause clings to the earth and will not rise into a clean period. When she says the two lines are \"too far apart for the same person to straddle from one to the other,\" the distance turns into a body."
      },
      {
        "kind": "p",
        "text": "From this she builds her own religious argument. \"Sin and love and fear are just sounds,\" she says, \"that people who never sinned nor loved nor feared have for what they never had and cannot have until they forget the words.\" Cora Tull talks about sin and salvation all the time, and Addie's point is that Cora's fluency proves she has known neither. She makes the joke in the clause \"Like Cora, who could never even cook\": the comma before \"who\" makes the insult sound like an afterthought. Cora's words go up; her cooking does not. At the end she comes back to her: \"people to whom sin is just a matter of words, to them salvation is just words too.\" If sin is only a word, salvation is only a word too. The emptiness belongs to Cora, who takes the words literally; Addie only points it out."
      },
      {
        "kind": "p",
        "text": "Her strangest image of a person is the jar. Thinking of Anse's name, she sees \"the word as a shape, a vessel,\" watches him \"liquefy and flow into it like cold molasses,\" and then finds \"the jar stood full and motionless: a significant shape profoundly without me like an empty door frame.\" Molasses is thick and slow, and it is something people eat; a person poured into a jar turns into a substance. The jar is full and still, yet it is \"without me\": it holds only the shape of the container. The empty door frame is the novel's clearest image of a role. It marks a way through, and nobody stands in it. Anse has been replaced by the shape and echo of the word \"Anse.\" Earlier she calls love \"just a shape to fill a lack,\" a lid over something it cannot fill. Then the sentence breaks: \"The shape of my body where I used to be a virgin is in the shape of a and I couldn't think Anse.\" It stops before the name, and that blank is where her body and her husband's name fail to meet. Addie can think of herself as \"three now,\" but she cannot make \"Anse\" fit the shape of her body. The blank is about sex too. Faulkner prints the failure itself and gives it no metaphor to hide behind."
      },
      {
        "kind": "added",
        "text": "The jar paragraph is where the argument changes kind. Before it, Addie has been subtracting: words are sound, love is a relation to nothing, motherhood is a debt. A jar is different, because a jar is not empty. It is made to be empty, and that is its use. When she says she is “just a shape to fill a lack,” she is not calling herself worthless; she is describing a container whose value is the space in it. The word, on this account, is the opposite: a shape that pretends to be full."
      },
      {
        "kind": "p",
        "text": "Her account of motherhood turns the family into a ledger. \"I gave Anse Dewey Dell to negative Jewel,\" she says. \"Then I gave him Vardaman to replace the child I had robbed him of.\" Children become credits and debits, a way to even out a secret. The bookkeeping is more shocking than the affair because it turns people into property. \"And so I have cleaned my house,\" she says at the end, but the novel has already shown what her house will become: a coffin, a wagon, a smell, a trail of buzzards. Respectability depends on names and accounts, so the ledger is social too. Whitfield's chapter, right after Addie's, moves the same problem into the plot: he resolves to confess, is delayed by the flood, and decides that \"He will accept the will for the deed.\" His repentance is a word standing in for the act. The preacher keeps the words, the deed disappears, and religion becomes a way of avoiding the body."
      },
      {
        "kind": "p",
        "text": "She uses words to argue that words are no good, and the chapter is itself a shape she pours her experience into. What stays with me is the gap between her voice and her dead body, between \"mother\" and the thing in the coffin. Faulkner never closes that gap; he builds the novel out of it. By the end the words are still going up, the body is still clinging to the earth, and the buzzards come down."
      },
      {
        "kind": "added",
        "text": "A reader can take the chapter as a puzzle in which Addie is wrong and the book knows it. I think it asks something harder: whether a reader can follow an argument made out of the very thing it distrusts and come out the other side without treating the words as decoration. Addie does not want to be understood; she wants to be unreadable to the people who would use her. Getting that across requires the misuse she claims to despise, which is why her chapter reads as a performance rather than a confession."
      }
    ],
    "reflections": [
      "In the submitted essay the jar was one image among several, and my last paragraph returned to the buzzards: “By the end the words are still going up, the body is still clinging to the earth, and the buzzards come down.” That ending was memorable and it stopped the argument at the image. The revision added a paragraph naming the jar as the hinge, where Addie stops subtracting and starts describing a container built to be empty. I went back to the chapter to test whether the jar could carry a claim, and the sentence about “a container whose value is the space in it” came from that return. Inquiry and argumentation were the same move here: I had to check what the paragraph could support before I could use it as evidence.",
      "The new closing paragraph is riskier, because it makes a claim about what the chapter asks a reader to do: “Addie does not want to be understood; she wants to be unreadable to the people who would use her.” That sentence made me think about rhetorical awareness, since Addie’s chapter addresses listeners who use words to manage other people and then performs the distrust it describes. Calling the chapter “a performance rather than a confession” helped me explain why it sounds theatrical. Earlier I thought revision meant adding more evidence. Here I added two paragraphs and kept the evidence count the same; most of the work was in changing what the existing evidence was for. I still need to work on endings. The original last line was a picture, and I replaced it with a claim, which felt less safe. That discomfort is useful, but I want to learn to end with a claim without leaning on a formula for what a reader is supposed to feel."
    ],
    "cites": [],
    "addedNote": "Two paragraphs added: the jar as the turning point, and a closing paragraph on what the chapter asks of a reader.",
    "words": 1127
  }
];

export const ROWS = [
  {
    "when": "Oct 2026",
    "title": "The corpse explains the words",
    "kind": "Short assignment 1",
    "status": "revised"
  },
  {
    "when": "Oct 2026",
    "title": "Memory, history and perspective",
    "kind": "Short assignment 2",
    "status": "original"
  },
  {
    "when": "Nov 2026",
    "title": "Part 1: research question",
    "kind": "Short assignment 3",
    "status": "original"
  },
  {
    "when": "Nov 2026",
    "title": "Proof on the skin",
    "kind": "Short assignment 4",
    "status": "revised"
  },
  {
    "when": "Nov 2026",
    "title": "Who and what to believe",
    "kind": "Major assignment 1",
    "status": "original"
  },
  {
    "when": "Nov 2026",
    "title": "Who gets to read the body",
    "kind": "Major assignment 2",
    "status": "revised"
  },
  {
    "when": "Oct 2026",
    "title": "The Southern Imaginary",
    "kind": "In-class writing",
    "status": "original"
  }
];

export const ORIGINALS: Record<string, { href: string; label: string }> = {
  "ma2": { "href": "originals/ma2-submitted.pdf", "label": "PDF" },
  "sa4": { "href": "originals/sa4-submitted.txt", "label": "text" },
  "sa1": { "href": "originals/sa1-submitted.txt", "label": "text" },
};

export type Submitted = {
  title: string;
  blocks: { kind: "p" | "list"; text: string }[];
};

export const SUBMITTED: Record<string, Submitted> = {
  "ma2": {
    "title": "Who Gets to Read the Body: Legibility and the Authority to Define in Faulkner and O'Connor",
    "blocks": [
      {
        "kind": "p",
        "text": "Two books here disagree about what a definition of the South is made of. An argument can be answered. A reading of a body cannot. In As I Lay Dying and in the two O'Connor stories I am using, a definition arrives as that kind of reading: someone looks at a leg, a shirt, a pair of ankles, and says what kind of person is standing there. My argument is that each text gives the power to define to a character who can read a body and be believed, and then hands the reader the same power at the end."
      },
      {
        "kind": "p",
        "text": "Cash Bundren builds his mother's coffin on the bevel and says so before he says anything else: \"I made it on the bevel\" (Faulkner 53). Thirteen numbered reasons follow. Most of them are carpentry. Then the list turns:"
      },
      {
        "kind": "list",
        "text": "1. Except."
      },
      {
        "kind": "list",
        "text": "2. A body is not square like a crosstie."
      },
      {
        "kind": "p",
        "text": "At the end of the list:"
      },
      {
        "kind": "list",
        "text": "1. It makes a neater job."
      },
      {
        "kind": "p",
        "text": "The list makes the decision look like reasoning. Cash measures his mother the way he would measure a set of joints, and the comedy comes from that care being entirely sincere. Addie supplies the theory from inside her one chapter. The word love, she says, is \"like the others,\" \"just a shape to fill a lack\" (Faulkner 116)."
      },
      {
        "kind": "p",
        "text": "Her chapter arrives after her death. The voice that tells the reader a word is a shape that fills a lack has already stopped being able to answer. The book's clearest account of definition comes from the one body in it that cannot be read back. What she leaves behind is a household that spends the rest of the novel turning her into a record. Cash builds the box to a specification, Anse weighs what a doctor would cost, and the family keeps walking. The word she distrusted is the one they keep using."
      },
      {
        "kind": "p",
        "text": "Cash's leg gets the same treatment. Nobody sends for a doctor. Darl reports what the family does without commenting on it: \"We loosen the splints and pour the cement over his leg, slow\" (Faulkner 142). The cement burns the leg black, and at Gillespie's the men break it off with a flat iron and a hammer. Anse says, \"I just aimed to help him\" (152). His reason comes earlier, in the wagon. They should have left Cash at Armstid's, but \"she wouldn't have us beholden,\" he says of Addie (132). To be beholden is to be somebody's tenant. The sentence is about credit and about grief at once. Anse keeps the family's name clear and Cash loses the leg."
      },
      {
        "kind": "p",
        "text": "The grandmother in \"A Good Man Is Hard to Find\" dresses for the same kind of reading. She pins \"a purple spray of cloth violets containing a sachet\" at her neckline so that \"in case of an accident, anyone seeing her dead on the highway would know at once that she was a lady\" (O'Connor, \"Good Man\" 11). She wants the dress to speak before anyone speaks to her. When the car turns over and the Misfit walks down the embankment, she tries the vocabulary she has. He is a good man. She offers him her son's extra shirt."
      },
      {
        "kind": "p",
        "text": "The Misfit's body refuses her reading in advance. He has no shirt or undershirt, his jeans are too tight, his ankles are red and thin above tan and white shoes, and he wears \"silver-rimmed spectacles that gave him a scholarly look\" (O'Connor, \"Good Man\" 21). O'Connor gives him the attention the grandmother gives a stranger. The shirt comes back. Bobby Lee drags Bailey's yellow shirt with the blue parrots out of the woods, the Misfit puts it on, and \"the grandmother couldn't name what the shirt reminded her of\" (26). She has spent her life naming people by their clothes; the one garment that would prove her right produces nothing."
      },
      {
        "kind": "p",
        "text": "The narrator hands the reader that shirt before the grandmother can name it. A reader who has been laughing at her for two pages is already holding the evidence she cannot use. O'Connor does not let the joke land on her alone. The parrot shirt is Bailey's, so the garment the grandmother cannot place belongs to her own son, and her system has no slot for him either. He is a father, a driver, a man with a temper, and none of that is readable in yellow cloth."
      },
      {
        "kind": "p",
        "text": "\"Good Country People\" gives the same test to a woman who thinks she is the one doing the reading. Hulga has a doctorate, a wooden leg, and a plan to see through the Bible salesman. The leg gets a description of its own: \"an ugly jointure where it was attached to the stump\" (O'Connor, \"Good Country People\" 193). Jointure also means the property settled on a widow; the adjective carries a legal sense along with the physicsl one. Pointer asks, \"Where does your wooden leg join on?\" (188), takes it off \"as tenderly as if it were a real one\" (193), and sets it where she cannot reach it. \"Leave it off for a while. You got me instead.\" Without it she feels \"entirely dependent on him.\""
      },
      {
        "kind": "p",
        "text": "His confession sounds like theology. Mrs. Hopewell's world would hear it that way, since she divides everyone into \"good country people\" and trash (O'Connor, \"Good Country People\" 170-71). What he says is closer to a statement about class: \"you ain't so smart. I been believing in nothing ever since I was born!\" (195). A man who believes in nothing has nothing to lose. He has just taken the only thing she owned that could be priced. He also tells her that \"Pointer ain't really my name. I use a different name at every house I call at\" (195). The one who does the appraising has no fixed name. The people he appraises keep theirs."
      },
      {
        "kind": "p",
        "text": "These books run on white bodies, and they need one body that is never appraised. In As I Lay Dying blackness enters as a comparison. Vardaman watches Cash's leg turn black under the cement and says, \"Your foot looks like a nigger's foot, Cash\" (Faulkner 152). A few lines later he says it about Jewel's burned back: \"Your back looks like a nigger's, Jewel\" (153). This is the child who decides his mother is a fish, so he means the comparison literally. The novel uses it structurally: it needs a measure for injury and for skin, and it finds one in a person who never appears."
      },
      {
        "kind": "p",
        "text": "O'Connor makes the same move visible. On the drive the grandmother points at \"a Negro child standing in the door of a shack\" and says, \"Oh look at the cute little pickaninny!\" Then, \"Wouldn't that make a picture, now?\" (O'Connor, \"Good Man\" 12). Then: \"If I could paint, I'd paint that picture.\" The child waves. The next sentence is \"The children exchanged comic books.\" By the end of the story the mother and children have been led into the woods to be shot, and the grandmother is shot in the ditch with the Misfit's face close to hers. She practiced that look on a child in a doorway. On the last page it is being practiced on her."
      },
      {
        "kind": "p",
        "text": "The child's wave is the one act in the story that does not ask to be interpreted. The wave makes no claim about class, and the narrator does not gloss it. The children go back to their comic books. Two paragraphs later the grandmother is using the same child as a picture, and a page after that, the family is in the ditch. The wave stays in the story as the smallest thing the accounting has no line for."
      },
      {
        "kind": "p",
        "text": "Yaeger's Dirt and Desire announces its project in its subtitle: Reconstructing Southern Women's Writing, 1930–1990. That tradition runs across black and white women writers, and the grotesque body is its common property (Yaeger). If the grotesque is shared, the question is why it keeps settling on white bodies. In these texts the white body is available for reading because the black body has been turned into scenery. Hale's Making Whiteness covers the decades when the settlement was made. Its argument is that whiteness in the segregated South was manufactured, and that the manufacturing was public (Hale)."
      },
      {
        "kind": "p",
        "text": "Put together, the three books explain how the figure became available. Cook writes a history of a literary type, Yaeger a history of a shared body, Hale a history of a racial surface (Cook; Yaeger; Hale). Each account explains why the figure keeps returning. What the fiction adds is a price, and the price falls on the person whose body is being read."
      },
      {
        "kind": "p",
        "text": "A poor white body can carry a verdict about the region without appearing to raise the question of race. That is what makes the figure useful to writers who want a regional truth that looks human. Because the figure is white, its failure cannot be pushed onto anyone else. Because it is poor, the failure shows on the surface. Cook's chapter on Faulkner is titled \"Faulkner's celebration of the poor white paradox,\" and the paradox is structural (Cook 39-63). The same body can prove the South degraded or prove it authentic, depending on who holds the pen, and the figure itself cannot answer."
      },
      {
        "kind": "p",
        "text": "In the rural South of the 1920s and 1930s, cotton tenancy and the crop-lien system made a family's standing a matter of what it owed. The Agricultural Adjustment Act of 1933 paid landowners to take acreage out of production and pushed tenants off the land. The Southern Tenant Farmers' Union formed in Arkansas in 1934. A family in that position could be counted and described. It could not answer."
      },
      {
        "kind": "p",
        "text": "Social workers and New Deal photographers treated the rural poor as a population to be surveyed; a survey defines by deciding which facts about a household count. Cash's inventory is that impulse before the agencies exist, with one difference: the family keeps the record, and keeping it turns a report into mourning. By 1941 the outsider's inventory had a famous example: two visitors published a book about three tenant families in Alabama, Agee and Evans's Let Us Now Praise Famous Men (Agee and Evans)."
      },
      {
        "kind": "p",
        "text": "O'Connor's own account of her grotesques is the strongest objection to all of this. In \"Some Aspects of the Grotesque in Southern Fiction\" she writes that the South \"is hardly Christ-centered\" and \"is most certainly Christ-haunted,\" and that southern writers keep returning to freaks because they still recognize one (O'Connor, \"Some Aspects\"). That explains why the figures are large. It does not explain why they are priced. A shock aimed at unbelief should fall wherever unbelief is; here it keeps falling on people who cannot afford a doctor. The story is more careful than my argument needs. The Misfit talks about Jesus more than the grandmother does. Her last gesture, calling him one of her own children (27), is the one moment when she stops reading a body for its class."
      },
      {
        "kind": "p",
        "text": "O'Connor could claim that moment as the corection arriving. It arrives after the shirt has been read and the family has been shot, and it costs the grandmother everything she had saved."
      },
      {
        "kind": "p",
        "text": "The question the course asks is who gets to define the South, and these books answer it in a way that is hard to use. Nobody in them holds a definition for long. Anse's authority over his family rests on a God he does not name and a debt he will not admit. The grandmother's rests on clothes. Pointer's rests on a name he throws away. The authority to define passes through the hands of people who cannot keep it, which is how the books can hand it to a reader without anyone noticing."
      },
      {
        "kind": "p",
        "text": "So who gets to define the South? In these books, whoever can read a body and be believed. Anse has that authority over his family. The grandmother has it over strangers, Pointer over Hulga, the narrator over all of them. Every definition in these texts has a payer: Cash's leg, Addie's coffin, Hulga's leg, the child in the doorway who waves and gets no answer. Cash's list is funny, and the laugh comes before anyone notices the agreement it asks for. Laughing at the grandmother is also a reading of her class. I finish these books with the same confidence the characters had that a body can be read, and with the same seat at the end of the line."
      }
    ]
  },
  "sa4": {
    "title": "Proof on the Skin: What the 1994 Interview with the Vampire Argues by Adding a Cut",
    "blocks": [
      {
        "kind": "p",
        "text": "Neil Jordan's 1994 film of Anne Rice's Interview with the Vampire keeps the novel's central exchange almost word for word, then hands Claudia a pair of scissors. When she asks which maker made her, she cuts Lestat's face, and the cuts close while she watches (00:51:44-00:51:52). By putting a wound on Lestat's body and taking it away, the film treats vampiric power as a finite condition of the body, one that can be shown and cannot be returned. It also turns Claudia's question into evidence of madness. The film gains a visual image of imortality and loses the novel's threat that a maker can unmake what he made."
      },
      {
        "kind": "p",
        "text": "Rice stages the scene as a duel in which no one touches anyone. Claudia lets a bunch of white chrysanthemums fall and asks, \"Which of you did it? Which of you made me what I am?\" (84). Lestat answers with another question: \"What you are? And would you be something other than what you are!\" (84). She climbs into a chair and curls up \"like the most helpless child,\" but \"there was nothing helpless about her stare\" (84). The power here is spoken. \"It's my power,\" Lestat says (84), then \"I can undo what I did. Both to you and to him\" (85). He threatens to break her \"in a thousand pieces\" (85). Her existence depends on his word."
      },
      {
        "kind": "p",
        "text": "The film keeps the question and the answer but puts a body between them. Lestat has already called her \"mad\" and said she \"pollutes the very house we live in\" (00:50:36-00:50:42). She asks, \"Which one of you made me the way I am?\" (00:51:21). He replies, \"What you are? A vampire gone insane, that pollutes its own bed!\" (00:51:23-00:51:28). She asks what happens if she cuts her hair again; he says it will grow back (00:51:28-00:51:32). Then she cuts him. The scissors open his cheeks, the skin closes almost at once, and he grabs her throat and pushes her away (00:51:44-00:51:52). Only then does she ask, \"How did you do it?\" (00:51:52). The camera gives Claudia and the audience the same evidence."
      },
      {
        "kind": "p",
        "text": "The change alters the argument. Rice's Lestat can claim to have made Claudia because he can claim to unmake her. The film omits \"I can undo what I did.\" It keeps \"It's in my power\" (00:51:57) and \"You'd be dead now if I hadn't\" (00:52:08), a claim about authorship. The violence is bounded: a cut that heals, a hand at the throat that does not kill. Power is biological and finite. The film gains a materialist clarity about vampirism as an irreversible condition. It loses the horror of conditional existence."
      },
      {
        "kind": "p",
        "text": "The film changes who asks. Rice's Lestat asks whether Claudia would be \"something other than what you are\" (84), which leaves her desire open. The film's Lestat answers, \"A vampire gone insane\" (00:51:25). That is a diagnosis. \"Insane\" makes her demand a symptom, and \"pollutes\" makes her a contaminant. The film has prepared this reading: before she asks anything, Lestat says \"She's mad!\" and \"She pollutes the very house we live in!\" (00:50:36-00:50:42). Rice's Claudia is \"icy\" and \"heartless\" (85), a researcher who studies Lestat \"as if he were a puppet on strings\" (84). The film's Claudia lunges at her maker and has to be stopped. The adaptation gives the girl a weapon and takes away her authority as a questioner."
      },
      {
        "kind": "p",
        "text": "The ending completes the shift. Rice ends with Lestat leaving and Claudia turning to \"books of the occult\" (85). The film moves to the porch, where Louis explains that she will never grow old or die, and she says, \"I shall never, ever grow up\" (00:52:53). She asks one more question, \"Tell me how it came to be that I am this... thing\" (00:53:04-00:53:09), but the scene has moved to comfort. For a 1994 prestige-horror audience, the star bodies of Cruise and Pitt make vampirism a spectacle. The gain is emotional access and visual immediacy. The cost is Rice's cold, philosophical Claudia."
      },
      {
        "kind": "p",
        "text": "The cut is an interpretation. By making Lestat's power visible and irrefutable, the film argues that power is a fact of the body. By calling Claudia insane, it argues that the demand to know that fact is pathology. The adaptation loses the novel's most radical thoght: that the maker's power includes the power to unmake, and that the creature's question is the beginning of freedom. What the film cannot show is a maker who might take the gift back. That possibility is what Rice's Claudia asks about, and the film has closed it off."
      }
    ]
  },
  "sa1": {
    "title": "Short Assignment 1",
    "blocks": [
      {
        "kind": "p",
        "text": "Addie Bundren's chapter is the part of As I Lay Dying that made me stop trusting the other narrators. She has been dead for several chapters by the time she speaks, and she is still the only one who tells us what words are really doing. She talks about words the way other people talk about the weather: they are everywhere and move through a room without touching anything. Names, promises, and words like \"mother\" and \"love\" are empty containers. Her body is rotting; the words were empty before the rot started. The trip to Jefferson becomes a test: can any word hold a person? None can, and the family keeps trying anyway, which is where the horror and the comedy both come from."
      },
      {
        "kind": "p",
        "text": "The passage comes after Addie has died and before the family crosses the river. The Bundrens are dragging her body to Jefferson because she asked to be buried with her own people, and Anse repeats that promise as if saying it enough times will make it true. Hers is the only chapter narrated by someone already dead, so the corpse gets to explain the words her family uses to justify the trip."
      },
      {
        "kind": "p",
        "text": "Her main idea is a simple contrast between speech and action. Words, she says, \"go straight up in a thin line, quick and harmless,\" while \"terribly doing goes along the earth, clinging to it.\" The upward line looks like prayer, at least the way Protestants picture it, and Addie reverses the values. Because the vertical line cannot touch anything, she calls it \"harmless\"; because people only meet on the ground, she calls the horizontal line \"terrible.\" The sentence moves the same way: clause after clause clings to the earth and will not rise into a clean period. When she says the two lines are \"too far apart for the same person to straddle from one to the other,\" the distance turns into a body."
      },
      {
        "kind": "p",
        "text": "From this she builds her own religious argument. \"Sin and love and fear are just sounds,\" she says, \"that people who never sinned nor loved nor feared have for what they never had and cannot have until they forget the words.\" Cora Tull talks about sin and salvation all the time, and Addie's point is that Cora's fluency proves she has known neither. She makes the joke in the clause \"Like Cora, who could never even cook\": the comma before \"who\" makes the insult sound like an afterthought. Cora's words go up; her cooking does not. At the end she comes back to her: \"people to whom sin is just a matter of words, to them salvation is just words too.\" If sin is only a word, salvation is only a word too. The emptiness belongs to Cora, who takes the words literally; Addie only points it out."
      },
      {
        "kind": "p",
        "text": "Her strangest image of a person is the jar. Thinking of Anse's name, she sees \"the word as a shape, a vessel,\" watches him \"liquefy and flow into it like cold molasses,\" and then finds \"the jar stood full and motionless: a significant shape profoundly without me like an empty door frame.\" Molasses is thick and slow, and it is something people eat; a person poured into a jar turns into a substance. The jar is full and still, yet it is \"without me\": it holds only the shape of the container. The empty door frame is the novel's clearest image of a role. It marks a way through, and nobody stands in it. Anse has been replaced by the shape and echo of the word \"Anse.\" Earlier she calls love \"just a shape to fill a lack,\" a lid over something it cannot fill. Then the sentence breaks: \"The shape of my body where I used to be a virgin is in the shape of a and I couldn't think Anse.\" It stops before the name, and that blank is where her body and her husband's name fail to meet. Addie can think of herself as \"three now,\" but she cannot make \"Anse\" fit the shape of her body. The blank is about sex too. Faulkner prints the failure itself and gives it no metaphor to hide behind."
      },
      {
        "kind": "p",
        "text": "Her account of motherhood turns the family into a ledger. \"I gave Anse Dewey Dell to negative Jewel,\" she says. \"Then I gave him Vardaman to replace the child I had robbed him of.\" Children become credits and debits, a way to even out a secret. The bookkeeping is more shocking than the affair because it turns people into property. \"And so I have cleaned my house,\" she says at the end, but the novel has already shown what her house will become: a coffin, a wagon, a smell, a trail of buzzards. Respectability depends on names and accounts, so the ledger is social too. Whitfield's chapter, right after Addie's, moves the same problem into the plot: he resolves to confess, is delayed by the flood, and decides that \"He will accept the will for the deed.\" His repentance is a word standing in for the act. The preacher keeps the words, the deed disappears, and religion becomes a way of avoiding the body."
      },
      {
        "kind": "p",
        "text": "She uses words to argue that words are no good, and the chapter is itself a shape she pours her experience into. What stays with me is the gap between her voice and her dead body, between \"mother\" and the thing in the coffin. Faulkner never closes that gap; he builds the novel out of it. By the end the words are still going up, the body is still clinging to the earth, and the buzzards come down."
      }
    ]
  }
};

export const NAMES: string[] = [
  "As I Lay Dying",
  "“A Good Man Is Hard to Find”",
  "“Good Country People”",
  "Interview with the Vampire",
  "the 1994 film"
];
