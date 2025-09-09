import React from "react";

const Result = ({ score, questionNumber, restartQuiz, reWatchQuiz }) => {
    return (
        <div>
            <h2>Kết Quả</h2>
            <p className="result">
                Bạn trả lời đúng <b>{score}</b> / <b>{questionNumber}</b> câu
                👏👏👏
            </p>
            <div className="resultButtonsContainer">
                <button className="result-button" onClick={reWatchQuiz}>
                    Xem lại
                </button>
                <button className="result-button" onClick={restartQuiz}>
                    Làm lại
                </button>
            </div>
        </div>
    );
};

export default Result;
