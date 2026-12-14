const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
    id: "com.arizona.streaminghub",
    version: "1.0.0",
    name: "Streaming Hub",
    description: "Plataformas de streaming para Origin y Stremio",
    resources: ["catalog", "meta"],
    types: ["movie"],
    idPrefixes: ["hub:"],
    catalogs: [
        {
            type: "movie",
            id: "platforms",
            name: "Plataformas"
        }
    ]
};

const platforms = [
    {
        id: "hub:netflix",
        type: "movie",
        name: "Netflix",
        poster: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
        posterShape: "landscape",
        description: "Netflix España"
    }
];

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(async (args) => {
    return {
        metas: args.id === "platforms" ? platforms : []
    };
});

builder.defineMetaHandler(async (args) => {
    return {
        meta: platforms.find(p => p.id === args.id) || null
    };
});

serveHTTP(builder.getInterface(), {
    port: Number(process.env.PORT) || 7000
});
