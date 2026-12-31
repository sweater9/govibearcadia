/** Everyday words for Neon Type, grouped by length so the game can start short and get longer. */
const RAW: Record<number, string> = {
  3: 'sun sky arc fox owl jam ink orb zip map cup bee pen web ice art box car dog cat egg fan gem hat key log net oak pie ram sea tea toy van win yak zoo bay cab dew elf fig gum hug jet kit lid mud nut ore pod rug saw tag urn vet wax yam',
  4: 'neon glow beam star moon rain wave fire bolt dash kite pixel game road ship gold rock leaf lamp fish bird frog cake milk sand snow tree wind blue jump fast play code core zoom tide maze lava mint pear plum ruby sage silk tusk vase wolf yarn zest bell crow duck edge fern grid hive iris jade knot lime mars nest oval palm quiz reef',
  5: 'laser orbit pulse spark comet light flash storm river ocean metal glass tiger zebra mango apple lemon grape chess piano music dance smile brave quick happy cloud dream earth flame frost globe heart honey jelly koala lunar magic noble olive pearl quilt radar solar tulip ultra vivid whale yacht zesty amber blaze candy delta eagle',
  6: 'galaxy planet rocket signal neuron cosmic marble puzzle target splash shadow silver bright dragon falcon garden hammer island jungle kitten ladder magnet nectar orange pepper quartz rabbit saturn temple violet window yellow zipper anchor bamboo candle desert ember fabric',
  7: 'rainbow thunder lantern balloon captain diamond emerald feather glacier harbour journey kingdom monsoon network octopus penguin pyramid quantum rhythm sapphire tornado unicorn volcano whisper crystal dolphin firefly gravity hexagon',
  8: 'starship midnight mountain sunshine treasure keyboard dinosaur elephant flamingo hologram mosquito nebulous overture pinwheel question skylight umbrella vineyard waterway asteroid',
}

/** Each list keeps only words of its own length. */
export const WORDS: Record<number, string[]> = Object.fromEntries(Object.entries(RAW).map(([n, words]) => [n, words.split(' ').filter((w) => w.length === Number(n))]))
