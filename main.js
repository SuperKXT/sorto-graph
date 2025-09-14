// Sort Time Measures.
var insertionTime;
var selectionTime;
var bubbleTime;
var mergeTime;
var quickTime;

// Sorted Arrays.
var insertionSorted;
var selectionSorted;
var bubbleSorted;
var mergeSorted;
var quickSorted;

//Search Time Measures.
var linearTime;
var binaryDTime;
var binaryRTime;

$(document).ready(function() {

	$(document).on('click', function(e) {
		// Insertion Sort Algorithm 
		if(e.target.id == "insertionSort") {
			insertionSort();
			$("#container").css("visibility", "hidden");
			$("#sortModal").css("visibility", "visible");
			$("#sortResultHeading").html("Insertion Sort");
			$("#sortResultUnsorted").html("UnSorted: " + getArray());
			$("#sortResultSorted").html("Sorted: " + insertionSorted);		}
		
		// Selection Sort Algorithm 
		else if(e.target.id == "selectionSort") {
			selectionSort();
			$("#container").css("visibility", "hidden");
			$("#sortModal").css("visibility", "visible");
			$("#sortResultHeading").html("Selection Sort");
			$("#sortResultUnsorted").html("UnSorted: " + getArray());
			$("#sortResultSorted").html("Sorted: " + selectionSorted);	
		}
		
		// Bubble Sort Algorithm 
		else if(e.target.id == "bubbleSort") {
			bubbleSort();
			$("#container").css("visibility", "hidden");
			$("#sortModal").css("visibility", "visible");
			$("#sortResultHeading").html("Bubble Sort");
			$("#sortResultUnsorted").html("UnSorted: " + getArray());
			$("#sortResultSorted").html("Sorted: " + bubbleSorted);		}
		
		// Merge Sort Algorithm 
		else if(e.target.id == "mergeSort") {
			mergeSort();
			$("#container").css("visibility", "hidden");
			$("#sortModal").css("visibility", "visible");
			$("#sortResultHeading").html("Merge Sort");
			$("#sortResultUnsorted").html("UnSorted: " + getArray());
			$("#sortResultSorted").html("Sorted: " + mergeSorted);		}
		
		// Quick Sort Algorithm 
		else if(e.target.id == "quickSort") {
			quickSort();			
			$("#container").css("visibility", "hidden");
			$("#sortModal").css("visibility", "visible");
			$("#sortResultHeading").html("Quick Sort");
			$("#sortResultUnsorted").html("UnSorted: " + getArray());
			$("#sortResultSorted").html("Sorted: " + quickSorted);		}
		
		// Generate Random Numbers
		else if(e.target.id == "randomizeNumber") {
			getRandomNumbers();
		}
				
		// Generate Random Strings
		else if(e.target.id == "randomizeString") {
			getRandomStrings();
		}
		
		// Hide Sort Modal
		else if(e.target.id == "sortBack") {
			$("#container").css("visibility", "visible");
			$("#sortModal").css("visibility", "hidden");
		}
		
		// Hide Search Modal
		else if(e.target.id == "searchBack") {
			$("#container").css("visibility", "visible");
			$("#searchModal").css("visibility", "hidden");
			$("#searchResult").html("");
		}
		
		// Linear Search
		else if(e.target.id == "linearSearch") {
			loadSearchOptions();
			$("#searchFunction").html("linearSearch");
			$("#container").css("visibility", "hidden");
			$("#searchModal").css("visibility", "visible");
		}
		
		// Binary Search Divide & Conquer
		else if(e.target.id == "binarySearchDivide") {
			loadSearchOptions();
			$("#searchFunction").html("binarySearchDivide");
			$("#container").css("visibility", "hidden");
			$("#searchModal").css("visibility", "visible");			
		}
		
		// Binary Search Recursive
		else if(e.target.id == "binarySearchRecursive") {
			loadSearchOptions();
			$("#searchFunction").html("binarySearchRecursive");
			$("#container").css("visibility", "hidden");
			$("#searchModal").css("visibility", "visible");			
		}
		
		// Search the array for key
		else if(e.target.id == "searchButton") {
			key = $("#searchKey").val();
			func = window[$("#searchArray").val()];
			searchFunc = window[$("#searchFunction").html()];
			searchFunc(func, key);
		}
		
		// Show Graph Screen
		else if(e.target.id == "graphButton") {
			$("#container").css("visibility", "hidden");
			$("#graphModal").css("visibility", "visible");
			drawSortGraph();
			drawSearchGraph();
		}
		
		// Graph Back Button
		else if(e.target.id == "graphBack") {
			$("#container").css("visibility", "visible");
			$("#graphModal").css("visibility", "hidden");				
		}
	});
});

// Get The numbers from the input field.
function getArray() {
	var str = $("#inputField").val();
	var arr = new Array();
	if (str.length == 0) {
		arr = new Array();
	} 
	else {
		if(isNaN(parseFloat(str))) {
			arr = str.split(",").map(String);
		}
		else {
			arr = str.split(",").map(Number);
		}
	}
	return arr;
}

// Fill the input field with 10000 random different numbers.
function getRandomNumbers() {
	$("#inputField").val("");
	var arr = [];
	var string = "";
	for(var i=0; i<2000; i++) {
		arr[i] = Math.ceil( Math.random() * 1000 );
	}
	for (i=0; i<arr.length; i++) {
		string += arr[i];
		if (i != arr.length-1) {
			string += ",";
		}
	}
	$("#inputField").val(string);
}

// Fill the input field with 1000 random strings of length 5.
function getRandomStrings() {
	$("#inputField").val("");
	var string = "";
	var text = "";
    var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
	for(var i =0; i<1000; i++) {
		text="";
		for(var j = 0; j < 5; j++) {
			text += possible.charAt(Math.floor(Math.random() * possible.length));
		}	
		string += text;
		if (i != 999) {
			string += ",";
		}
	}
	$("#inputField").val(string);
}

// Insertion Sort Function.
function insertionSort() {
	var start = new Date().getTime();
	var arr = getArray();
	if (arr == null || arr.length == 0) {
        return;
    }	
	for (var m=1; m<arr.length; m++) {
		for (var n=m; n>0; n--) {
			if(arr[n] < arr[n-1]) {
				var temp = arr[n];
				arr[n] = arr[n-1];
				arr[n-1] = temp;
			}
		}
	}
	insertionSorted = arr;
	var end = new Date().getTime();
	insertionTime = end - start;
}

// Selection Sort Funciton.
function selectionSort() {
	var start = new Date().getTime();
	var arr = getArray();
	if (arr == null || arr.length == 0) {
        return;
    }
	for (var m = 0; m < (arr.length-1); m++)
    {
        var index = m;
        for (var n = m+1; n<arr.length; n++) {
            if (arr[n] < arr[index]) {
                index = n;
			}
		}
            var smallerNumber = arr[index]; 
            arr[index] = arr[m];
            arr[m] = smallerNumber;
    }
	selectionSorted = arr;
	var end = new Date().getTime();
	selectionTime = end - start;
}

// Bubble Sort Function.
function bubbleSort() {
	var start = new Date().getTime();
	var arr = getArray();
	if (arr == null || arr.length == 0) {
        return;
    }	
	for (var m=arr.length; m>0; m--) {
		for (var n=1; n<=m; n++) {
			if (arr[n-1] > arr[n]) {
				var temp = arr[n];
				arr[n] = arr[n-1];
				arr[n-1] = temp;
			}
		}
	}
	bubbleSorted = arr;
	var end = new Date().getTime();
	bubbleTime = end - start;
}

// Merge Sort Function.
function mergeSort() {
	var start = new Date().getTime();
	var arr = getArray();
	if (arr == null || arr.length == 0) {
		return;
	}
    length = arr.length;
    mergeSorted = mergeSortRec(0, length - 1, arr);
	var end = new Date().getTime();
	mergeTime = end - start;
}
function mergeSortRec(left, right, arr) {
	if (left < right) {
        var middle = Math.floor(left + (right - left) / 2);
        // Below step sorts the left side of the array
        mergeSortRec(left, middle, arr);
        // Below step sorts the right side of the array
        mergeSortRec(middle + 1, right, arr);
        // Now merge both sides
        mergeParts(left, middle, right, arr);
	}
	return arr;
}
function mergeParts(left, middle, right, arr) {
	var tempMergArr = new Array();
	for (var i=left; i <= right; i++) {
        tempMergArr[i] = arr[i];
    }
    var i = left;
    var j = middle + 1;
    var k = left;
	while (i <= middle && j <= right) {
		if (tempMergArr[i] <= tempMergArr[j]) {
			arr[k] = tempMergArr[i];
			i++;
		}
		else {
			arr[k] = tempMergArr[j];
			j++;
		}
		k++;
	}
	while (i <= middle) {
		arr[k] = tempMergArr[i];
		k++;
		i++;
	}
	return arr;
}

// Quick Sort Function.
function quickSort() {
	var start = new Date().getTime();
	var arr = getArray();
	if (arr == null || arr.length == 0) {
        return;
    }
    var length = arr.length;
	quickSorted = quickSortRec(0, length-1, arr)
	var end = new Date().getTime();
	quickTime = end - start;
}
function quickSortRec(left, right, arr) {
	var i = left;
	var j = right;
	var tmp;
	var mid = Math.floor((left + right) / 2);
	var pivot = arr[mid];
	while (i <= j) {
		while (arr[i] < pivot)
			i++;
		while (arr[j] > pivot)
			j--;
		if (i <= j) {
			tmp = arr[i];
			arr[i] = arr[j];
			arr[j] = tmp;
			i++;
			j--;
		}
	}
	if (left < j)
		quickSortRec(left, j, arr);
	if (i < right)
		quickSortRec(i, right, arr);
	return arr;
}

// Loads Options on the search Modal.
function loadSearchOptions() {
	//var options = $("#searchArray").find("#optionInsertion").html();
	//alert(options);
	if( !(insertionSorted === null || insertionSorted === undefined || insertionSorted === NaN)) {
		if($("#searchArray").children("#optionInsertion").length == 0) {
			$("#searchArray").append("<option id='optionInsertion' value='insertionSorted'>Insertion Sort</option>")
		}
	}
	if( !(selectionSorted === null || selectionSorted === undefined || selectionSorted === NaN)) {
		if($("#searchArray").children("#optionSelection").length == 0) {
			$("#searchArray").append("<option id='optionSelection' value='selectionSorted'>Selection Sort</option>")
		}
	}	
	if( !(bubbleSorted === null || bubbleSorted === undefined || bubbleSorted === NaN)) {
		if($("#searchArray").children("#optionBubble").length == 0) {
			$("#searchArray").append("<option id='optionBubble' value='bubbleSorted'>Bubble Sort</option>")
		}
	}
	if( !(mergeSorted === null || mergeSorted === undefined || mergeSorted === NaN)) {
		if($("#searchArray").children("#optionMerge").length == 0) {
			$("#searchArray").append("<option id='optionMerge' value='mergeSorted'>Merge Sort</option>")
		}
	}	
	if( !(quickSorted === null || quickSorted === undefined || quickSorted === NaN)) {
		if($("#searchArray").children("#optionQuick").length == 0) {
			$("#searchArray").append("<option id='optionQuick' value='quickSorted'>Quick Sort</option>")
		}
	}	
}

// Linear Search Funciton.
function linearSearch(arr, key) {
	var start = new Date().getTime();	
	var length = arr.length;
	var found = false;
	for(var i=0; i<length; i++){
		if(arr[i] == key){
			found = true;
		}
	}
	if(found) {
		$("#searchResult").html("Key: " + key + " Found")
	}
	else {
		$("#searchResult").html("Key: " + key + " Not Found")		
	}
	var end = new Date().getTime();
	linearTime = end - start;
}

// Binary Search Divide & Conquer Function.
function binarySearchDivide(arr, key) {
	var start = new Date().getTime();	
	var beg = 0; 
	var end = arr.length - 1; 
	var found = false;
	while (beg <= end) { 
		var mid = Math.floor((beg + end) / 2); 
		if (key == arr[mid]) { 
			found = true;
			break;
		} 
		if (key < arr[mid]) { 
			end = mid - 1; 
		} 
		else { 
			beg = mid + 1; 
		} 
	} 
	if(found) {
		$("#searchResult").html("Key: " + key + " Found")
	}
	else {
		$("#searchResult").html("Key: " + key + " Not Found")		
	}
	var end = new Date().getTime();
	binaryDTime = end - start;
}

// Binary Search Recursive Function.
function binarySearchRecursive(arr, key) {
	var start = new Date().getTime();	
	var beg = 0; 
	var end = arr.length; 
	var found = false;
	found = binarySearchRec(arr, key, beg, end);
	if(found) {
		$("#searchResult").html("Key: " + key + " Found")
	}
	else {
		$("#searchResult").html("Key: " + key + " Not Found")		
	}
	var end = new Date().getTime();
	binaryRTime = end - start;
}
function binarySearchRec(arr, key, beg, end) {
	if (beg < end) { 
		var mid = Math.floor(beg + (end - beg) / 2);
		if (key < arr[mid]) {
			return binarySearchRec(arr, key, beg, mid);
		}
		else if (key > arr[mid]) {
			return binarySearchRec(arr, key, (mid+1), end);
		}
		else {
			return true;
		}
	}
	return false;
}

// Sort Graphing Function.
function drawSortGraph() {
	var largest; 
	largest = Math.max(insertionTime, selectionTime, bubbleTime, mergeTime, quickTime);
	if(largest) {
		var highest = (Math.ceil(largest / 10) * 10);
		$("#graphSortBottomHighest").html(highest);
		insertionSize = insertionTime / highest * 100;
		$("#graphInsertion").width(insertionSize + '%');			
		$("#graphInsertion").hover(function() {$("#graphInsertion").html(insertionTime);}, function() {
			$("#graphInsertion").html("Insertion");});		
		selectionSize = selectionTime / highest * 100;
		$("#graphSelection").width(selectionSize + '%');
		$("#graphSelection").hover(function() {$("#graphSelection").html(selectionTime);}, function() {
			$("#graphSelection").html("Selection");});			
		bubbleSize = bubbleTime / highest * 100;
		$("#graphBubble").width(bubbleSize + '%');
		$("#graphBubble").hover(function() {$("#graphBubble").html(bubbleTime);}, function() {
			$("#graphBubble").html("Bubble");});			
		mergeSize = mergeTime / highest * 100;
		$("#graphMerge").width(mergeSize + '%');
		$("#graphMerge").hover(function() {$("#graphMerge").html(mergeTime);}, function() {
			$("#graphMerge").html("Merge");});			
		quickSize = quickTime / highest * 100;
		$("#graphQuick").width(quickSize + '%');
		$("#graphQuick").hover(function() {$("#graphQuick").html(quickTime);}, function() {
			$("#graphQuick").html("Quick");});			
	}
	else {
		alert("Use all the sorting funcitons first");
	}
}

// Search Graphing Function.
function drawSearchGraph() {
	var largest; 
	largest = Math.max(linearTime, binaryDTime, binaryRTime);
	if(!isNaN(largest)) {
		var highest = (Math.ceil(largest / 10) * 10);
		$("#graphSearchBottomHighest").html(highest);
		linearSize = linearTime / highest * 100;
		$("#graphLinear").width(linearSize + '%');			
		$("#graphLinear").hover(function() {$("#graphLinear").html(linearTime);}, function() {
			$("#graphLinear").html("Linear");});		
		binaryDSize = binaryDTime / highest * 100;
		$("#graphBinaryD").width(binaryDSize + '%');
		$("#graphBinaryD").hover(function() {$("#graphBinaryD").html(binaryDTime);}, function() {
			$("#graphBinaryD").html("Binary DC");});			
		binaryRSize = binaryRTime / highest * 100;
		$("#graphBinaryR").width(binaryRSize + '%');
		$("#graphBinaryR").hover(function() {$("#graphBinaryR").html(binaryRTime);}, function() {
			$("#graphBinaryR").html("Binary Rec");});				
	}
	else {
		alert("Use all the searching funcitons first");
	}	
}