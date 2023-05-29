import xml from 'fast-xml-parser';
import phin from 'phin';

const xmlParser = new xml.XMLParser();
const avatars = new Map();

export default async function parseUser(user: Record<string, any>) {
    if (user.steam && !avatars.get(user.steam)) {
        const id = BigInt("0x" + user.steam.replace('steam:', ''));
        const res = await phin(`https://steamcommunity.com/profiles/${id}?xml=1`);
        const steam = xmlParser.parse(res.body);
        if (steam.profile?.steamID)
            avatars.set(user.steam, steam.profile.avatarMedium);
    }

    return {
        ...user,
        password: undefined,
        avatar: avatars.get(user.steam)
    };
}