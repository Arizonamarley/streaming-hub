const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
    id: "com.arizona.streaminghub",
    version: "1.1.0",
    name: "Streaming Hub",
    description: "Plataformas de streaming para Origin y Stremio",
    resources: ["catalog", "meta", "stream"],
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

const netflix = {
    id: "hub:netflix",
    type: "movie",
    name: "Netflix",
    poster: "https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif",
    posterShape: "landscape",
    description: "Netflix España",
    links: [
        {
            name: "Abrir catálogo",
            category: "Plataformas",
            url: "stremio:///discover"
        }
    ]
};

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(async (args) => {
    return {
        metas: args.id === "platforms" ? [netflix] : []
    };
});

builder.defineMetaHandler(async (args) => {
    return {
        meta: args.id === netflix.id ? netflix : null
    };
});

builder.defineStreamHandler(async (args) => {
    return {
        streams: args.id === netflix.id ? [
            {
                name: "Streaming Hub",
                title: "Abrir catálogo",
                externalUrl: "stremio:///discover"
            }
        ] : []
    };
});

serveHTTP(builder.getInterface(), {
    port: Number(process.env.PORT) || 7000
});
