import Head from "next/head";

export default function Custom404() {
    return (
        <>
            <Head>
                <title>Expesh - 404 Error</title>
            </Head>
            <div className="error404">
                <div title="404">404</div>
            </div>
        </>
    )
}