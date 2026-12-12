const STORAGE_KEY = "brewLabVote_v1";

function getVotes() {

    const empty = {

        left: 0,

        right: 0,

        history: []

    };

    try {

        const data = JSON.parse(

            localStorage.getItem(STORAGE_KEY)

        );

        return data || empty;

    }

    catch {

        return empty;

    }

}



function saveVotes(data) {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(data)

    );

}



function addVote(side) {

    const data = getVotes();

    if (side === "left") {

        data.left++;

    }

    if (side === "right") {

        data.right++;

    }

    data.history.push({

        side,

        time: Date.now()

    });

    saveVotes(data);

}



function resetVotes() {

    saveVotes({

        left: 0,

        right: 0,

        history: []

    });

}