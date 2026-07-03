const API_BASE = "/api";

export async function uploadHeadshot(file){
    const form = new FormData();
    form.append("file", file);
    const response = await fetch(`${API_BASE}/upload-headshot`, {
        method: "POST",
        body: form,
    });
    if (!response.ok) {
        throw new Error(`Failed to upload headshot: ${response.statusText}`);
    } 
    return response.json();   
}

export async function createjob({prompt, numThumbnails, headshotUrl}){
    const response = await fetch(`${API_BASE}/create-job`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({prompt, num_thumbnails, headshotUrl}),
    });
    if (!response.ok) {
        throw new Error(`Failed to create job: ${response.statusText}`);
    }
    return response.json();
}

export async function subscribeToJob(jobId, {onThumbnailReady, onThumbnailFailed, onJobCompleted, onError}){
    const es = new EventSource(`${API_BASE}/jobs/${jobId}/stream`);
    es.addEventListener("thumbnail_ready", (event) => {
        onThumbnailReady(JSON.parse(event.data));
    });
    es.addEventListener("thumbnail_failed", (event) => {
        onThumbnailFailed(JSON.parse(event.data));
    });
    es.addEventListener("job_completed", (event) => {
        onJobCompleted(JSON.parse(event.data));
        es.close(); // Close the connection when the job is completed
    });
    es.addEventListener("error", (event) => {
        onError(event); 
        es.close(); // Close the connection on error
    });

    return es; // Return the EventSource instance so it can be closed manually if needed
}