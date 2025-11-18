(()=>{
        window.abTestPilotPortNumber = 3007;
        const abTestPilotMainInformation = {
  "parentTargeting": [],
  "testInfo": [
    {
      "hostnames": [
        "https:\u002F\u002Fwww.dior.com"
      ],
      "id": "1763399655222_74_add_plp_nav_bar",
      "targetingFiles": {
        "customJS": function activator(active) {
  // document.body.addEventListener('click', (e) => {
  //   active(true);
  // });
  return true;
},
        "elementChecker": {
          "multiple_rules_check_by_condition": "OR",
          "rules": [],
          "_comments": {
            "EXAMPLE": [
              {
                "selector": "body",
                "is_matched": true,
                "waiting_time": 1000,
                "total_element_count": 1
              },
              {
                "selector": ".grid-plp",
                "is_matched": false,
                "waiting_time": 2000,
                "total_element_count": 1
              }
            ],
            "multiple_rules_check_by_condition": "Use 'AND' to run the test only if all conditions are met. Use 'OR' to run the test if any condition is met.",
            "keep the array empty": "If you want to run the test on all pages, keep the array empty.",
            "selector": "Define the CSS selector for the element you want to check.",
            "is_matched": "Set to 'true' if the element should be present, 'false' if it should not be.",
            "waiting_time": "Time in milliseconds to wait for the element to appear.",
            "total_element_count": "Number of elements that should match the selector."
          }
        },
        "urlChecker": {
          "multiple_rules_check_by_condition": "OR",
          "targeting_rules": [
            {
              "value": "\u002Fhttps?:\\\u002F\\\u002F(www\\.)?[^\\s\u002F$.?#].[^\\s]*\u002Fgi",
              "match_type": "REGEX_MATCHED"
            }
          ],
          "_comment": {
            "description": "Use 'targeting_rules' to define conditions for matching URLs.",
            "rules": [
              "Use 'AND' to run the test only if all conditions are met. Use 'OR' to run the test if any condition is met.",
              "Use 'EXACTLY_MATCHED' to match the exact URL.",
              "Use 'URL_CONTAINS' to check if the URL contains a specific substring.",
              "Use 'URL_DOES_NOT_CONTAIN' to check if the URL does NOT contain a specific substring.",
              "Use 'REGEX_MATCHED' to apply a regex pattern for matching URLs.",
              "Use 'REGEX_DOES_NOT_MATCH' to apply a regex pattern that should NOT match URLs.",
              "If multiple conditions are added, all will be checked against the target URLs.",
              "By default, your test will only run under the website's hostname unless specified otherwise."
            ],
            "example": {
              "multiple_rules_check_by_condition": "OR",
              "targeting_rules": [
                {
                  "value": "https:\u002F\u002Fwww.example.com",
                  "match_type": "EXACTLY_MATCHED"
                },
                {
                  "value": "example.com",
                  "match_type": "URL_CONTAINS"
                },
                {
                  "value": "blockedsite.com",
                  "match_type": "URL_DOES_NOT_CONTAIN"
                },
                {
                  "value": "\u002Fexample\\.com\u002Fgi",
                  "match_type": "REGEX_MATCHED"
                },
                {
                  "value": "\u002Fforbidden\\.com\u002Fgi",
                  "match_type": "REGEX_DOES_NOT_MATCH"
                }
              ]
            }
          }
        }
      },
      "testType": "A\u002FB",
      "variationFiles": {
        "css": ".hide-sticky-nav-carousel {\n  display: none;\n}\n\n.show-sticky-nav-carousel {\n  display: block;\n}\n\n\u002F* Sticky container *\u002F\n.sticky-nav-container {\n  position: fixed;\n  top: 30px;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 50%;\n  z-index: 9999;\n  background: white;\n  padding: 10px;\n  border-radius: 7px;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);\n}\n\n\u002F* Horizontal scroll nav *\u002F\n.sticky-nav {\n  display: flex;\n  overflow-x: auto;\n  gap: 20px;\n  scrollbar-width: none; \u002F* Firefox *\u002F\n}\n\n.sticky-nav::-webkit-scrollbar {\n  display: none; \u002F* Safari\u002FChrome *\u002F\n}\n\n\u002F* Each nav item *\u002F\n.nav-item {\n  display: flex;\n  align-items: center;\n  white-space: nowrap;\n  cursor: pointer;\n  padding: 6px 12px;\n  border-radius: 12px;\n}\n\n\u002F* Icon wrapper with grey background *\u002F\n.nav-icon {\n  width: 40px;\n  height: 40px;\n  min-width: 32px;\n  background: #f3f3f3;\n  border-radius: 5px;\n  margin-right: 8px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.nav-icon img {\n  width: 30px;\n  height: 30px;\n  object-fit: contain;\n}\n\n.nav-item span {\n  font-size: 15px;\n  color: #333;\n  font-weight: 500;\n}\n\n\u002F* Mobile responsiveness *\u002F\n@media (max-width: 600px) {\n  .sticky-nav-container {\n    width: 90%;\n    top: 10px;\n    padding: 8px;\n  }\n  .nav-item span {\n    font-size: 14px;\n  }\n}",
        "js": "function waitForElem(selector, callback, min = 1, isVar = false, timer = 10000, freq = 25) {\n  const el = isVar ? window[selector] : document.querySelectorAll(selector);\n  if (timer \u003C= 0) return;\n\n  ((!isVar && el.length \u003E= min) || (isVar && typeof window[selector] !== \"undefined\"))\n    ? callback(isVar ? window[selector] : el)\n    : setTimeout(() =\u003E waitForElem(selector, callback, min, isVar, timer - freq, freq), freq);\n}\n\nfunction onVisible(elem, callback, options = { threshold: 0 }) {\n  const observer = new IntersectionObserver((entries) =\u003E {\n    entries.forEach(entry =\u003E {\n      callback(entry.target, entry.isIntersecting);\n    });\n  }, options);\n\n  observer.observe(elem);\n\n  return observer; \n}\n\nfunction addingStickyNav() {\n\n  waitForElem(\".category-banner__title\", () =\u003E {\n\n    waitForElem(\".pd-carousel-container\", () =\u003E {\n      const carousel = document.querySelector(\".pd-carousel-container\");\n\n      const mymCarousel = document.querySelectorAll(\".pd-carousel-slide\");\n     \n      const stickyNavContainer = document.createElement(\"div\");\n      stickyNavContainer.classList.add(\"sticky-nav-container\");\n\n      const stickyNav = document.createElement(\"div\");\n      stickyNav.classList.add(\"sticky-nav\");\n\n      mymCarousel.forEach(item =\u003E {\n        const navImg = item.querySelector('img');\n        const imgTitle = item.querySelector('.cover-image__ontitle').innerText;\n        \n        \u002F\u002F -------------------------------------------------------------\n\n        const navItem = document.createElement(\"div\");\n        navItem.classList.add(\"nav-item\");\n\n        const navIcon = document.createElement(\"div\");\n        navIcon.classList.add(\"nav-icon\");\n\n        const img = document.createElement(\"img\");\n        img.src = navImg.getAttribute('data-src');\n        img.alt = imgTitle;\n        navIcon.appendChild(img);\n\n        navItem.addEventListener('click', () =\u003E {\n          navImg.click();\n        });\n        \n        navItem.appendChild(navIcon);\n\n        const span = document.createElement(\"span\");\n        span.textContent = imgTitle;\n\n        navItem.appendChild(span);\n        stickyNav.appendChild(navItem);\n\n        \u002F\u002F-----------------------------------------------------------------\n\n      });\n\n      stickyNavContainer.appendChild(stickyNav);\n      document.body.appendChild(stickyNavContainer);\n\n      onVisible(carousel, (el, visible) =\u003E {\n        if(visible){\n          stickyNavContainer.classList.remove(\"show-sticky-nav-carousel\");\n          stickyNavContainer.classList.add(\"hide-sticky-nav-carousel\");\n        } else {\n          stickyNavContainer.classList.remove(\"hide-sticky-nav-carousel\");\n          stickyNavContainer.classList.add(\"show-sticky-nav-carousel\");\n        }\n      });\n    });\n\n  });\n}\n\naddingStickyNav();\n"
      },
      "websiteName": "dior",
      "testName": "navbar",
      "touchPointName": null,
      "variationName": "add-plp-nav-bar"
    }
  ],
  "targetMet": {
    "customJS": function checker(activator) {
  const checkingTimeout = 3600000;
  return new Promise((resolve) => {
    const startTime = Date.now();
    const result = {
      type: "customJS",
      status: false,
      messages: [],
      summary: "",
      time: 0,
      details: {
        activationMethod: null,
        checkingTimeout,
        receivedCallback: false,
        executionTime: 0,
        triggeredBy: "timeout",
        wasImmediate: false,
      },
    };

    let isCompleted = false;
    let timeoutId;

    const active = (value) => {
      if (!isCompleted) {
        isCompleted = true;
        clearTimeout(timeoutId);

        result.status = value === true;
        result.details.receivedCallback = true;
        result.details.triggeredBy = value
          ? "manual_activation"
          : "manual_deactivation";
        result.details.activationMethod = "callback";

        result.messages.push(
          value
            ? "Activated through manual callback"
            : "Deactivated through manual callback"
        );

        finalizeResult();
        resolve(result);
      }
    };

    const finalizeResult = () => {
      result.time = Date.now() - startTime;
      result.details.executionTime = result.time;
      result.summary = result.status
        ? `Active (${result.details.triggeredBy.replace(/_/g, " ")})`
        : `Inactive (${result.details.triggeredBy.replace(/_/g, " ")})`;
    };

    try {
      const activatorResult = activator(active);

      // Only handle EXPLICIT boolean returns immediately
      if (typeof activatorResult === "boolean") {
        result.status = activatorResult;
        result.details = {
          ...result.details,
          activationMethod: "immediate",
          triggeredBy: activatorResult
            ? "immediate_activation"
            : "immediate_deactivation",
          wasImmediate: true,
        };
        result.messages.push(
          `Immediate ${activatorResult ? "activation" : "deactivation"} from return value`
        );
        finalizeResult();
        resolve(result);
        return;
      }

      // For non-boolean returns, wait for callback/timeout
      timeoutId = setTimeout(() => {
        if (!isCompleted) {
          result.messages.push(`Timed out after ${checkingTimeout}ms`);
          result.details.triggeredBy = "timeout";
          finalizeResult();
          resolve(result);
        }
      }, checkingTimeout);
    } catch (error) {
      result.messages.push(`Activator error: ${error.message}`);
      result.details.triggeredBy = "error";
      finalizeResult();
      resolve(result);
    }
  });
},
    "elementChecker": function checker(rulesConfig) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const result = {
      type: "elementChecker",
      status: true,
      messages: [],
      summary: "",
      time: 0,
      details: {
        conditionType: rulesConfig.multiple_rules_check_by_condition || "OR",
        rulesEvaluated: [],
        totalTime: 0,
        totalChecks: 0,
      },
    };

    if (!rulesConfig.rules || rulesConfig.rules.length === 0) {
      result.messages.push("No rules defined - running test on all pages");
      result.summary = "No rules defined. Test will run on all pages.";
      result.time = Date.now() - startTime;
      resolve(result);
      return;
    }

    const ruleChecks = rulesConfig.rules.map((rule) => {
      return new Promise((ruleResolve) => {
        const ruleStartTime = Date.now();
        let intervalId;
        let timeoutId;
        let finalCheckDone = false;
        let checksPerformed = 0;

        const evaluateCondition = (finalCheck = false) => {
          checksPerformed++;
          const elements = document.querySelectorAll(rule.selector);
          const elementCount = elements.length;
          const countMatches = elementCount === rule.total_element_count;

          let pass = false;
          let message = "";

          if (rule.is_matched) {
            if (countMatches && !finalCheck) {
              // Immediate success for positive match
              pass = true;
              message =
                `Element found immediately: ${rule.selector} ` +
                `(Expected ${rule.total_element_count}, Found ${elementCount})`;
              clearTimeout(timeoutId);
              clearInterval(intervalId);
            } else if (finalCheck) {
              // Final check for positive match
              pass = countMatches;
              message = pass
                ? `Element found after full wait: ${rule.selector} ` +
                  `(Expected ${rule.total_element_count}, Found ${elementCount})`
                : `Element not found after ${rule.waiting_time}ms: ${rule.selector} ` +
                  `(Expected ${rule.total_element_count}, Found ${elementCount})`;
            }
          } else {
            if (countMatches && !finalCheck) {
              // Immediate failure for negative match
              pass = false;
              message =
                `Unwanted element found immediately: ${rule.selector} ` +
                `(Found ${elementCount} when expecting none)`;
              clearTimeout(timeoutId);
              clearInterval(intervalId);
            } else if (finalCheck) {
              // Final check for negative match
              pass = !countMatches;
              message = pass
                ? `No unwanted elements after ${rule.waiting_time}ms: ${rule.selector}`
                : `Unwanted elements persisted: ${rule.selector} ` +
                  `(Found ${elementCount} when expecting none)`;
            }
          }

          if (message) {
            ruleResolve({
              ...rule,
              pass,
              time: Date.now() - ruleStartTime,
              checksPerformed,
              finalElementCount: elementCount,
              message,
            });
            finalCheckDone = true;
          }
        };

        // Initial immediate check
        evaluateCondition();

        // Only set up interval if not already resolved
        if (!finalCheckDone) {
          intervalId = setInterval(evaluateCondition, 100);
          timeoutId = setTimeout(() => {
            clearInterval(intervalId);
            if (!finalCheckDone) evaluateCondition(true);
          }, rule.waiting_time);
        }
      });
    });

    Promise.allSettled(ruleChecks).then((results) => {
      const resolvedRules = results.map((r) => r.value);

      result.details.rulesEvaluated = resolvedRules;
      result.details.totalTime = Date.now() - startTime;
      result.details.totalChecks = resolvedRules.reduce(
        (sum, rule) => sum + rule.checksPerformed,
        0
      );

      resolvedRules.forEach((rule) => {
        result.messages.push(rule.message);
      });

      const passStatuses = resolvedRules.map((r) => r.pass);
      result.status =
        result.details.conditionType === "AND"
          ? passStatuses.every(Boolean)
          : passStatuses.some(Boolean);

      const passedCount = passStatuses.filter(Boolean).length;
      result.summary = result.status
        ? `Passed - ${passedCount}/${resolvedRules.length} rules met`
        : `Failed - ${passedCount}/${resolvedRules.length} rules met`;

      result.time = result.details.totalTime;
      resolve(result);
    });
  });
},
    "urlChecker": function checker(rulesConfig) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const result = {
      type: "urlChecker",
      status: true,
      messages: [],
      summary: "",
      time: 0,
      details: {
        currentURL: window.location.href,
        conditionType: null,
        rulesEvaluated: [],
      },
    };

    // Handle empty rules case
    if (
      !rulesConfig.targeting_rules ||
      rulesConfig.targeting_rules.length === 0
    ) {
      result.messages.push("No targeting rules defined. All URLs are allowed.");
      result.summary = "No targeting rules defined. All URLs are allowed.";
      result.time = Date.now() - startTime;
      resolve(result);
      return;
    }

    const currentURL = window.location.href;
    result.details.conditionType =
      rulesConfig.multiple_rules_check_by_condition || "OR";

    // Evaluate each rule
    result.details.rulesEvaluated = rulesConfig.targeting_rules.map((rule) => {
      const ruleResult = { rule, pass: false, message: "" };

      try {
        switch (rule.match_type) {
          case "EXACTLY_MATCHED":
            ruleResult.pass = currentURL === rule.value;
            ruleResult.message = ruleResult.pass
              ? `URL exactly matches '${rule.value}'`
              : `URL does not exactly match '${rule.value}' (current: ${currentURL})`;
            break;

          case "URL_CONTAINS":
            ruleResult.pass = currentURL.includes(rule.value);
            ruleResult.message = ruleResult.pass
              ? `URL contains '${rule.value}'`
              : `URL does not contain '${rule.value}'`;
            break;

          case "URL_DOES_NOT_CONTAIN":
            ruleResult.pass = !currentURL.includes(rule.value);
            ruleResult.message = ruleResult.pass
              ? `URL successfully excluded '${rule.value}'`
              : `URL contains excluded string '${rule.value}'`;
            break;

          case "REGEX_MATCHED": {
            const cleanedRegex = rule.value.replace(/^\/|\/[gimuy]*$/g, "");
            const regex = new RegExp(cleanedRegex, "gi");
            ruleResult.pass = regex.test(currentURL);
            ruleResult.message = ruleResult.pass
              ? `URL matched regex pattern ${rule.value}`
              : `URL failed to match regex pattern ${rule.value}`;
            break;
          }

          case "REGEX_DOES_NOT_MATCH": {
            const cleanedRegex = rule.value.replace(/^\/|\/[gimuy]*$/g, "");
            const regex = new RegExp(cleanedRegex, "gi");
            ruleResult.pass = !regex.test(currentURL);
            ruleResult.message = ruleResult.pass
              ? `URL correctly excluded by regex pattern ${rule.value}`
              : `URL matched excluded regex pattern ${rule.value}`;
            break;
          }

          default:
            ruleResult.message = `Unknown match type: ${rule.match_type}`;
        }
      } catch (error) {
        ruleResult.message = `Error evaluating rule: ${error.message}`;
      }

      result.messages.push(ruleResult.message);
      return ruleResult;
    });

    // Determine final status
    const passes = result.details.rulesEvaluated.map((r) => r.pass);
    result.status =
      result.details.conditionType === "AND"
        ? passes.every(Boolean)
        : passes.some(Boolean);

    // Generate summary
    const ruleCount = result.details.rulesEvaluated.length;
    const passedCount = passes.filter(Boolean).length;

    result.summary = result.status
      ? `Passed - ${passedCount}/${ruleCount} rules matched (${result.details.conditionType} condition)`
      : `Failed - Only ${passedCount}/${ruleCount} rules matched (required ${result.details.conditionType})`;

    // Add timing
    result.time = Date.now() - startTime;

    resolve(result);
  });
}
  }
}
        window.abTestPilotVariaTionInfo = {};
        window.abTestPilot = {};
        function abTestPilotFilterTestsByHostname(testInfo) {
            return testInfo.filter(item => {
                return item.hostnames.some(hostname => {
                    const hostnameWithoutSlash = hostname.endsWith("/") ? hostname.slice(0, -1) : hostname;
                    const originWithoutSlash = window.location.origin.endsWith("/") ? window.location.origin.slice(0, -1) : window.location.origin;
                    return hostnameWithoutSlash.includes(originWithoutSlash) || originWithoutSlash.includes(hostnameWithoutSlash);
                });
            });
        }

        function abTestPilotFilterTestsByParentTargeting(testInfo, parentTargeting) {
            const parentTargetingIDs = parentTargeting.map(item => item.variationIdList).flat();
            const testsWithParentTargeting = testInfo.filter(item => parentTargetingIDs.includes(item.id));
            const testsWithoutParentTargeting = testInfo.filter(item => !parentTargetingIDs.includes(item.id));
            return { testsWithParentTargeting, testsWithoutParentTargeting };
        }

        function abTestPilotGetApplicableParentTargeting(parentTargeting, testsWithParentTargeting) {
            return parentTargeting.filter(item => {
                return item.variationIdList.some(id => {
                    return testsWithParentTargeting.some(test => test.id === id);
                });
            });
        }

        async function abTestPilotTargetMet(targetMetFiles, targetingFiles) {
            const results = await Promise.all([
                targetMetFiles.customJS(targetingFiles.customJS),
                targetMetFiles.elementChecker(targetingFiles.elementChecker),
                targetMetFiles.urlChecker(targetingFiles.urlChecker)
            ]);
            return results;
        }

        function transformTests(tests) {
            return tests.reduce((acc, test) => {
                // If the test has a parentTargetingId, handle grouping
                if (test.parentTargetingId) {
                    // Find or create the group for this parentTargetingId
                    let group = acc.find(item => item.id === test.parentTargetingId);
                    if (!group) {
                        group = {
                            id: test.parentTargetingId,
                            testName: test.testName,
                            variationName: test.variationName,
                            testType: test.testType,
                            touchPointInfo: [],
                            websiteName: test.websiteName,
                            status: test.status,
                            parentTargetingId: ""
                        };
                        acc.push(group);
                    }
                    // Add the touch point information to the group
                    group.touchPointInfo.push({
                        name: test.touchPointName,
                        id: test.id,
                        status: test.status
                    });
                } else {
                    // For tests without parentTargetingId, just push them as they are
                    acc.push(test);
                }
                return acc;
            }, []);
        }

        function abTestPilotApplyTestVariation(test) {
            const style = document.createElement("style");
            style.innerHTML = test.variationFiles.css;
            style.type = "text/css";
            style.id = 'abTestPilot-' + test.id;
            document.head.appendChild(style);

            const script = document.createElement("script");
            script.innerHTML = test.variationFiles.js;
            script.type = "text/javascript";
            script.id = 'abTestPilot-' + test.id;
            document.head.appendChild(script);
        }

        async function abTestPilotProcessTests(tests, targetMet, parentTargetingData) {
            // for (const test of tests) {
            tests.forEach(async (test, i) => {
                const result = await abTestPilotTargetMet(targetMet, test.targetingFiles);
                const isParentTargeting = parentTargetingData.isParentTargeting;               

                abTestPilotVariaTionInfo[test.id] = {
                    status: result.every(item => item.status === true) ? "Active" : "Inactive",
                    message: result.every(item => item.status === true) ? "Targeting Met and Variation Applied" : "Targeting Not Met and Variation Not Applied",
                    targetingDetails: result,
                    id: test.id,
                    websiteName : test.websiteName,
                    testName : test.testName,
                    variationName : test.variationName,
                    testType : test.testType
                }
                if(test.touchPointName) {
                    abTestPilotVariaTionInfo[test.id].touchPointName = test.touchPointName;
                }
                if(isParentTargeting) {
                    const parentResult = parentTargetingData.result;
                    const parentResultData = parentTargetingData.resultData;
                    const parentTargetingInfo = parentTargetingData.info;
                    abTestPilotVariaTionInfo[test.id].status = parentResult ? result.every(item => item.status === true) ? "Active" : "Inactive" : "Inactive";
                    abTestPilotVariaTionInfo[test.id].parentTargetingDetails = parentResultData;
                    abTestPilotVariaTionInfo[test.id].result = {
                        touchPointTargeting: abTestPilotVariaTionInfo[test.id].status,
                        parentTargeting: parentResult ? "Active" : "Inactive"
                    }
                    abTestPilotVariaTionInfo[test.id].parentTargetingTestInfo = parentTargetingInfo;
                    abTestPilotVariaTionInfo[test.id].message = parentResult ? result.every(item => item.status === true) ? "Both of the Parent and touch point targeting met and Variation Applied" : "Parent Targeting Met but touch point targeting not met and Variation Not Applied" : result.every(item => item.status === true) ? "Touch point targeting met but Parent Targeting not met and Variation is not Applied" : "Both of the Parent and touch point targeting not met and Variation Not Applied";
                }
                // on abTestPilot pilot variation we have set the data in this way. if there is parent targeting then we will add a key on the object of that parent targeting id and inside that we will include the parent information and inside there we will keep the child test details and if there is no parent targeting then we will keep the test details directly on the object.
                
                abTestPilot = Object.entries(abTestPilotVariaTionInfo).reduce((acc, [key, value]) => {
                    if(value.parentTargetingTestInfo) {
                        if(!acc[value.parentTargetingTestInfo.parentTargetingId]) {
                            acc[value.parentTargetingTestInfo.parentTargetingId] = {
                                // parentTargetingInfo: value.parentTargetingTestInfo,
                                "id" : value.parentTargetingTestInfo.parentTargetingId,
                                "targetingFiles" : value.parentTargetingTestInfo.targetingFiles,
                                "parentTargetingDetails" : value.parentTargetingDetails,
                                "status" : value.parentTargetingDetails.every(item => item.status === true) ? "Active" : "Inactive",
                                message: value.parentTargetingDetails.every(item => item.status === true) ? "Parent targeting Met" : "Parent targeting does not Met",
                                "variationIdList" : value.parentTargetingTestInfo.variationIdList,
                                "tests": [],
                                "touchPoints": [],
                                "variationStatus": [],
                                "testName" : value.testName,
                                "variationName" : value.variationName,
                                "testType" : value.testType,
                                "websiteName" : value.websiteName,
                            }
                        }
                        acc[value.parentTargetingTestInfo.parentTargetingId].tests.push(value);
                        acc[value.parentTargetingTestInfo.parentTargetingId].touchPoints.push(value.touchPointName);
                        acc[value.parentTargetingTestInfo.parentTargetingId].variationStatus.push(value.targetingDetails.every(item => item.status === true) ? true : false);
                    }
                    else {
                        acc[key] = value;
                    }
                    return acc;
                }, {});
                if (abTestPilotVariaTionInfo[test.id].status === "Active") {
                    abTestPilotApplyTestVariation(test);
                }
            })
        }

        const abTestPilotApplicableTestsBasedOnTheWebsite = abTestPilotFilterTestsByHostname(abTestPilotMainInformation.testInfo);
        window.abTestPilotAllTest =  transformTests(abTestPilotApplicableTestsBasedOnTheWebsite.map(item => {
            return {
                "id": item.id,
                testName: item.testName,
                variationName: item.variationName,
                testType: item.testType,
                touchPointName: item.touchPointName,
                websiteName: item.websiteName,
                status: "Waiting",
                parentTargetingId: (abTestPilotMainInformation?.parentTargeting?.find(i => i.variationIdList.includes(item.id)))?.parentTargetingId,
            }
        }));
        const { testsWithParentTargeting, testsWithoutParentTargeting } = abTestPilotFilterTestsByParentTargeting(abTestPilotApplicableTestsBasedOnTheWebsite, abTestPilotMainInformation.parentTargeting);
        const abTestPilotApplicableParentTargeting = abTestPilotGetApplicableParentTargeting(abTestPilotMainInformation.parentTargeting, testsWithParentTargeting);

        abTestPilotApplicableParentTargeting.forEach(item => {
            abTestPilotTargetMet(abTestPilotMainInformation.targetMet, item.targetingFiles).then(result => {                
                const applicableTests = abTestPilotMainInformation.testInfo.filter(test => item.variationIdList.includes(test.id));
                abTestPilotProcessTests(applicableTests, abTestPilotMainInformation.targetMet, {isParentTargeting: true, resultData: result, result: result.every(item => item.status === true), info: item});                
            });
        });

        abTestPilotProcessTests(testsWithoutParentTargeting, abTestPilotMainInformation.targetMet, {isParentTargeting: false});    

    })()