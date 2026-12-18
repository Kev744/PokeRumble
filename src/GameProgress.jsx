import React, { useRef } from "react";
import Dialog2 from "./Dialog2";
import { getLocalizedString } from "./utils/TranslationData";
import "./GameProgress.css";

export default function GameProgress({ lang, game, found, total, resetCount = found, resetNote, onReset }) {
    const dialog = useRef(null);
    const deleteLabel = getLocalizedString(lang, "deleteProgressionButton");

    function confirmReset() {
        dialog.current.closeDialog();
        onReset();
    }

    return (
        <div className="game-progress">
            <div className="game-progress-count">
                <progress aria-label={getLocalizedString(lang, "progress")} max={total} value={found} />
                <span>{found} / {total}</span>
            </div>
            <button type="button" className="delete-progress" disabled={resetCount === 0}
                    onClick={() => dialog.current.openDialog()} aria-haspopup="dialog">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
                </svg>
                {deleteLabel}
            </button>
            <Dialog2 ref={dialog} className="progress-confirmation" aria-labelledby="delete-progress-question"
                     aria-describedby={resetNote ? "delete-progress-scope" : undefined}>
                <p id="delete-progress-question">{getLocalizedString(lang, "deleteProgression", { game })}</p>
                {resetNote && <p id="delete-progress-scope">{resetNote}</p>}
                <div className="progress-actions">
                    <button type="button" onClick={() => dialog.current.closeDialog()}>
                        {getLocalizedString(lang, "cancel")}
                    </button>
                    <button type="button" className="delete-progress" onClick={confirmReset}>
                        {found === total ? getLocalizedString(lang, "deleteAndReplay") : deleteLabel}
                    </button>
                </div>
            </Dialog2>
        </div>
    );
}
