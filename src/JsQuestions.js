function JsQuestions(){

    const arr1 = [1, 2, 3, 4, 5, 10, 13, 18];
    const arr2 = [];
    const arr3 = [1, 2, 2, 3, 6, 5, 4, 4, 5, 3, 8, 7];
    const arr4 = [1, [2, 3, [4, [5, 6, 7, [8, 9]]]]];
    const users = [
        { name: "Surya", age: 24 },
        { name: "Arun", age: 22 },
        { name: "Bala", age: 26 }
    ];
    const users2 = [
        { name: "Surya", department: "IT" },
        { name: "Arun", department: "HR" },
        { name: "Bala", department: "IT" }
    ];
    const str1 = "JuSt a raNDom sTrIng";
    const str2 = "Hello";
    const str3 = "aaaaaaaaaabcbdddddd";
    const str4 = "level";

    function findDuplicates(arr){
        const seen = new Set();
        const duplicates = new Set();

        for(const item of arr){
            if(seen.has(item)){
                duplicates.add(item);
            } else{
                seen.add(item);
            }
        }

        return [...duplicates];
    }

    function removeDuplicates(arr){
        const output = new Set(arr);

        return [...output]
    }

    function reverseString(s){
        let output = "";
        for(let i = s.length-1; i >= 0; i--){
            output += s[i];
        }
        
        return output;
    }

    function firstNonRepeat(s){
        const freq = {};
        for(let char of s){
            if(freq[char]){
                freq[char] += 1;
            } else{
                freq[char] = 1;
            }
        }
        for(let char of s){
            if(freq[char] === 1){
                return char;
            }
        }

        return "All are repeating char"
    }

    function isPalindrome(s){
        let l = 0;
        let r = s.length-1;
        while(l < r){
            if(s[l] !== s[r]) return false;
            l++;
            r--;
        }
        return true;
    }

    function flattenArray(arr){
        const result = [];

        for(let item of arr){
            if(Array.isArray(item)){
                result.push(...flattenArray(item));
            } else{
                result.push(item);
            }
        }

        return result;
    }

    function myMap(arr, callback){
        const result = [];
        
        for(let i = 0; i < arr.length; i++){
            result.push(callback(arr[i], i, arr));
        }

        return result;
    }

    function myReduce(arr, callback, initialValue){
        let accumulator;
        let startIndex;

        if(initialValue === undefined){
            accumulator = arr[0];
            startIndex = 1;
        } else{
            accumulator = initialValue;
            startIndex = 0;
        }

        for(let i = startIndex; i < arr.length; i++){
            accumulator = callback(accumulator, arr[i], i, arr);
        }

        return accumulator;
    }

    const callback = (acc, curr) => acc*curr;

    function debounce(fn, delay){
        let timer;

        return function(...args){
            clearTimeout(timer);
            timer = setTimeout(() => {
                fn.apply(this, args);
            }, delay);
        }
    }

    function throttle(fn, delay){
        let lastcall = 0;

        return function(...args){
            const now = Date.now();
            if(now - lastcall >= delay){
                lastcall = now;
                fn.apply(this, args);
            }
        }
    }

    function mySort(arr, prop, order="asc"){
        return [...arr].sort((a,b) => {
            const valA = a[prop];
            const valB = b[prop];

            let result = 0;

            if(typeof valA === "number" && typeof valB === "number"){
                result = valA - valB;
            } else if(typeof valA === "string" && typeof valB === "string"){
                if(valA < valB) result = -1;
                else if(valA > valB) result = 1;
                else result = 0;
            }

            return order === "desc"? -result : result;
        });
    }

    function countChar(s){
        const freq = {};
        for(let char of s){
            if(char === " ") continue;
            if(freq[char]){
                freq[char]++;
            } else{
                freq[char] = 1;
            }
        }
        return freq;
    }

    function convertToObject(users, prop1, prop2){
        const result = {};
        for(let user of users){
            result[user[prop1]] = user[prop2];
        }
        return result;
    }

    function largestNumber(arr){
        if(arr.length === 0) return "Array is empty";
        let output = arr[0];
        for(let num of arr){
            if(num > output) output = num;
        }
        return output;
    }

    function groupByProp(arr, prop){
        const output = {};        
        for(let obj of arr){
            if(output[obj[prop]]){
                output[obj[prop]].push(obj);
            } else{
                output[obj[prop]] = [obj];
            }
        }
        return output;
    }

    function myPromiseAll(promises){
        return new Promise((resolve, reject) => {
            const result = [];
            let resolvedCount = 0;
            
            if(promises.length === 0){
                resolve([]);
                return;
            }

            promises.forEach((promise, index) => {
                Promise.resolve(promise)
                    .then((value) => {
                        result[index] = value;
                        resolvedCount++;
                        if(resolvedCount === promises.length){
                            resolve(result);
                        }
                    })
                    .catch((error) => {
                        reject(error);
                    })
            })
        })
    }

    function deepClone(value){
        if(value === null || value !== "object"){
            return value;
        }

        if(Array.isArray(value)){
            return value.map(deepClone);
        }

        const result = {};
        for(let key in value){
            result[key] = deepClone(value[key]);
        }
        return result;
    }

    function intersection(arr1, arr2){
        const set = new Set(arr2);
        const resultSet = new Set(arr1.filter((item) => set.has(item)));
        return [...resultSet];
    }

    function toTitleCase(s){
        return s
            .split(" ")
            .map(word => (
                word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word
            ))
            .join(" ");
    }

    function memoize(fn){
        const cache = {};

        return function(...args){
            const key = JSON.stringify(args);
            if(key in cache){
                return cache[key];
            }
            const result = fn.apply(this, args);
            cache[key] = result;
            return result;
        };
    }

    return(
        <div className="js_questions">
            <div className="1">
                {`1. Result of find Duplicates function for ${arr3} is ${findDuplicates(arr3)}`}
            </div>
            <div className="2">
                {`2. Result of remove Duplicates function for ${arr3} is ${removeDuplicates(arr3)}`}
            </div>
            <div className="3">
                {`3. Result of reverse string function for ${str2} is ${reverseString(str2)}`}
            </div>
            <div className="4">
                {`4. Result of first non repeating function for ${str3} is ${firstNonRepeat(str3)}`}
            </div>
            <div className="5">
                {`5. Result of palindrome function for ${str3} is ${isPalindrome(str3)} and for ${str4} is ${isPalindrome(str4)}`}
            </div>
            <div className="6">
                {`6. Result of Flatten function for ${JSON.stringify(arr4)} is ${JSON.stringify(flattenArray(arr4))}`}
            </div>
            <div className="7">
                {console.log(myMap)}
                {`7. Map function solved - check console`}
            </div>
            <div className="8">
                {console.log(myReduce)}
                {`8. My Reduce function result for [${arr1}], callback - ${callback}, initial value - 1 
                is ${myReduce(arr1, callback, 1)}`}
            </div>
            <div className="9">
                {console.log(debounce)}
                {`9. Debounce function solved - check console`}
            </div>
            <div className="10">
                {console.log(throttle)}
                {`10. Throttle function solved - check console`}
            </div>
            <div className="11">
                {`11. Sort by prop - ${JSON.stringify(mySort(users, "name", "desc"))}`}
            </div>
            <div className="12">
                {console.log(countChar(str1))}
                {`12. Count of the characters - ${JSON.stringify(countChar(str1))}`}
            </div>
            <div className="13">
                {console.log(convertToObject(users, "name", "age"))}
                {`13. Convert to a single object - ${JSON.stringify(convertToObject(users, "name", "age"))}`}
            </div>
            <div className="14">
                {`14. Largest number in the array = ${largestNumber(arr2)}`}
            </div>
            <div className="15">
                {console.log(groupByProp(users, "department"))}
                {`15. Group users by a property - ${JSON.stringify(groupByProp(users2, "department"))}`}
            </div>
            <div className="16">
                {console.log(myPromiseAll)}
                {`16. Promise All function solved - check console`}
            </div>
            <div className="17">
                {console.log(deepClone)}
                {`17. Deepclone of an value/ object - check console`}
            </div>
            <div className="18">
                {`18. Result of intersection of [${arr1}] and [${arr3}] is ${intersection(arr1, arr3)}`}
            </div>
            <div className="19">
                {`19. Solution for titlecase function for ${str1} is ${toTitleCase(str1)}`}
            </div>            
            <div className="20">
                {console.log(memoize)}
                {`20. Memoize function - check console`}
            </div>
        </div>
    )

}

export default JsQuestions;