const addBookmarkBtn = document.getElementById('addBookmarkBtn');
const bookmarkList = document.getElementById('bookmarkList');
const bookmarkNameInput = document.getElementById('bookmarkNameInput');
const bookmarkURLInput = document.getElementById('bookmarkURLInput');

//  загрузка закладок из localStorage при загрузке страницы

document.addEventListener('DOMContentLoaded',loadBookmarks);

addBookmarkBtn.addEventListener('click', function() {
    const name = bookmarkNameInput.value.trim();
    const url = bookmarkURLInput.value.trim();

    if (!name || !url) {
        alert('Please enter both name and URL for the bookmark.');
        return;
    } else{
        if(!url.startsWith('http://') && !url.startsWith('https://')){
            alert('Please enter a valid URL starting with http:// or https://');
            return;
        }

        addBookmark(name, url);
        saveBookmark(name, url);
        bookmarkNameInput.value = '';
        bookmarkURLInput.value = '';
    }

})

function addBookmark(name, url) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = name;
    link.target = '_blank';

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click',function() {
        bookmarkList.removeChild(li);
        removeBookmarkFromStorage(name, url);
    });

    li.appendChild(link);
    li.appendChild(removeButton);

    bookmarkList.appendChild(li);
}

function getBookmarksFromStorage() {
    const bookmarks = localStorage.getItem('bookmarks');
    return bookmarks ? JSON.parse(bookmarks) : [];
}

function saveBookmark(name, url) {
    const bookmarks = getBookmarksFromStorage();
    bookmarks.push({ name, url });
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function loadBookmarks() {
    const bookmarks = getBookmarksFromStorage();
    bookmarks.forEach(bookmark => {
        addBookmark(bookmark.name, bookmark.url);
    });
}

function removeBookmarkFromStorage(name, url) {
    const bookmarks = getBookmarksFromStorage();
    const updatedBookmarks = bookmarks.filter(bookmark => !(bookmark.name === name && bookmark.url === url));
    localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
}
