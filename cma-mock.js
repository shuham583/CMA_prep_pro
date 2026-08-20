const MOCK_COUNT = 50;
const QUESTIONS_PER_MOCK = 20;


/* ================= MOCK CREATOR ================= */

function createMock(level, paperId, mockNumber) {

  const paper = getPaper(level, paperId);

  if (!paper) return null;

  const bank =
    buildQuestionBank(
      level,
      paperId,
      Math.max(
        QUESTIONS_PER_MOCK * MOCK_COUNT,
        150
      )
    );

  const questions = [];

  /*
    Different starting point for every mock.
    This prevents Mock 1, Mock 2, etc.
    from simply showing the same sequence.
  */

  const start =
    ((mockNumber - 1) * QUESTIONS_PER_MOCK)
    % bank.length;

  for (let i = 0; i < QUESTIONS_PER_MOCK; i++) {

    questions.push(
      bank[
        (start + i) % bank.length
      ]
    );
  }

  return {

    id:
      `${level}_${paperId}_mock_${mockNumber}`,

    number: mockNumber,

    title:
      `${paper.id} Mock Test ${mockNumber}`,

    paper: paper.name,

    duration: QUESTIONS_PER_MOCK * 60,

    questions

  };
}


function getMock(level, paperId, mockNumber) {

  return createMock(
    level,
    paperId,
    mockNumber
  );
}


function getAllMocks(level, paperId) {

  const mocks = [];

  for (
    let i = 1;
    i <= MOCK_COUNT;
    i++
  ) {

    mocks.push(
      createMock(
        level,
        paperId,
        i
      )
    );
  }

  return mocks;
}