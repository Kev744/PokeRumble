import React, { useState } from "react";
import { getLocalizedString } from "./utils/TranslationData";

const imageSource = (id) => require(`./images/${id}.png`);

export default function QuizImage({ id, nextId, lang, ready, onReady }) {
    const [failed, setFailed] = useState(false);

    return (
        <div className="quiz-image" aria-busy={!ready && !failed}>
            {failed ? (
                <div className="quiz-image-status" role="alert">
                    {getLocalizedString(lang, "imageError")}
                    <button type="button" onClick={() => setFailed(false)}>
                        {getLocalizedString(lang, "imageRetry")}
                    </button>
                </div>
            ) : (
                <>
                    <img
                        src={imageSource(id)}
                        alt=""
                        style={{ visibility: ready ? "visible" : "hidden" }}
                        onLoad={onReady}
                        onError={() => setFailed(true)}
                    />
                    {!ready && (
                        <span className="quiz-image-status" role="status">
                            {getLocalizedString(lang, "imageLoading")}
                        </span>
                    )}
                    {ready && nextId != null && nextId !== id && (
                        <img hidden src={imageSource(nextId)} alt="" />
                    )}
                </>
            )}
        </div>
    );
}
