const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Convert a past-tense complex sentence containing a polite request
    {
      tcId: 'Pos_Fun_001',
      name: 'Convert a past-tense complex sentence containing a polite request',
      input: 'karuNaakaralaa Oyaata puLuvandha mata meeka poddak balalaa kiyanna kiyala mama maedamta kiyadhdhi.maedam ee gaena mata balalaa dhunnaa.',
      expected: 'කරුණාකරලා ඔයාට පුළුවන්ද මට මේක පොඩ්ඩක් බලලා කියන්න කියල මම මැඩම්ට කියද්දි.මැඩම් ඒ ගැන මට බලලා දුන්නා.',
      category: 'Past Tense Polite Request',
      grammar: 'Complex sentence',
      length: 'M'
    },
    //Convert a negative compound sentence used in daily conversation
    {
      tcId: 'Pos_Fun_002',
      name: 'Convert a negative compound sentence used in daily conversation',
      input: 'mata eeka karanna bae.eeka mata therenne naee.',
      expected: 'මට ඒක කරන්න බැ.ඒක මට තෙරෙන්නෙ නෑ.',
      category: 'Daily language usage',
      grammar: 'Negative Compound sentence',
      length: 'M'
    },
    //Convert an interrogative daily conversation sentence with a conditional claus
    {
      tcId: 'Pos_Fun_003',
      name: 'Convert an interrogative daily conversation sentence with a conditional claus',
      input: 'oyaa gedharadha inne? Oyaa gedharanam  mama adha ennadha oyaalage gedhara.',
      expected: 'ඔයා ගෙදරද ඉන්නේ? ඔයා ගෙදරනම්  මම අද එන්නද ඔයාලගෙ ගෙදර.',
      category: 'Daily conversation / conditional planning',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    //Convert a simple daily sentence expressing a present-tense recreational activity
    {
      tcId: 'Pos_Fun_004',
      name: 'Convert a simple daily sentence expressing a present-tense recreational activity',
      input: 'mama sellam karanna yanavaa.',
      expected: 'මම සෙල්ලම් කරන්න යනවා.',
      category: 'Daily activity ',
      grammar: 'Simple Sentence',
      length: 'S'
    },
//Convert a compound workplace sentence with embedded instruction, including English brand term (Zoom) and place name

    {
      tcId: 'Pos_Fun_005',
      name: 'Convert a compound workplace sentence with embedded instruction, including English brand term (Zoom) and place name',
      input: 'thamaalii office enna parakku vena nisaa.Mama eyaata kiyuvaa meeting ekata Zoom valin joined venna kiyalaa.',
      expected: 'තමාලී office එන්න පරක්කු වෙන නිසා.මම එයාට කියුවා meeting එකට Zoom වලින් joined වෙන්න කියලා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence, declarative, present tense, positive, embedded instruction (polite request), contains English brand term (Zoom) and proper noun',
      length: 'M'
    },
    
    //Convert a compound sentence with punctuation (declarative + interrogative)
    {
      tcId: 'Pos_Fun_006',
      name: 'Convert a compound sentence with punctuation (declarative + interrogative)',
      input: 'mama gedhara yanavaa! Oyath enavadha?',
      expected: 'මම ගෙදර යනවා! ඔයත් එනවද?',
      category: 'Daily language usag',
      grammar: 'Compound sentence (declarative + interrogative), present tense, positive, contains punctuation (!, ?)',
      length: 'M'
    },
    
    // Convert a Informal sentence with slang and polite request
    {
      tcId: 'Pos_Fun_007',
      name: 'Convert a Informal sentence with slang and polite request',
      input: 'appatasiri,mata assignment eka karanna amathaka vunaa kiyapanko',
      expected: 'අප්පටසිරි,මට assignment එක කරන්න අමතක වුනා කියපන්කො',
      category: 'Informal language',
      grammar: 'Simple sentence with interjection, past tense, positive, polite request, colloquial phrasing',
      length: 'M'
    },
    //Convert a Greeting with follow-up question
    {
      tcId: 'Pos_Fun_008',
      name: 'Convert a Greeting with follow-up question',
      input: 'Suba udhaeesanak! kohomadha oyaata?',
      expected: 'සුබ උදෑසනක්! කොහොමද ඔයාට?',
      category: 'Daily language usage',
      grammar: 'Compound sentence (Exclamatory + Interrogative), present tense, positive, contains punctuation (!, ?)',
      length: 'M'
    },
    //Convert a Polite question request with singular pronoun
    {
      tcId: 'Pos_Fun_009',
      name: 'Convert a Polite question request with singular pronoun',
      input: 'karuNaakaralaa mata podi udhavvak karanna puluvandha oyaata?',
      expected: 'කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුලුවන්ද ඔයාට?',
      category: 'Daily language usage',
      grammar: 'Simple interrogative sentence, present tense, positive, polite request, singular pronoun',
      length: 'M'
    },
    
    // Convert a Direct command - compound imperative
    {
      tcId: 'Pos_Fun_010',
      name: 'Convert a Direct command - compound imperative',
      input: 'vahaama issarahata yanna',
      expected: 'වහාම ඉස්සරහට යන්න',
      category: 'Daily language usage',
      grammar: 'Compound imperative sentence, direct command, present tense, positive',
      length: 'S'
    },
    //Convert a simple request-short
    {
      tcId: 'Pos_Fun_011',
      name: 'Convert a simple request-short',
      input: 'mata oone kaeema kadeeta gihin enna',
      expected: 'මට ඕනෙ කෑම කඩේට ගිහින් එන්න',
      category: 'Daily language usage',
      grammar: 'Simple Sentence',
      length: 'M'
    },
    
    // Convert a Informal repeated words with action
    {
      tcId: 'Pos_Fun_012',
      name: 'Convert a Informal repeated words with action',
      input: 'ela ela machan,api ikmanata vaedee karala kohee hari kanna yamu',
      expected: 'එල එල මචන්,අපි ඉක්මනට වැඩේ කරල කොහේ හරි කන්න යමු',
      category: 'Slang / informal language',
      grammar: 'Compound sentence',
      length: 'M'
    },
    //Convert on OTP and SMS abbreviations
    {
      tcId: 'Pos_Fun_013',
      name: 'Convert on OTP and SMS abbreviations',
      input: 'Telegram ekata logging vedhdhi,OTP eka SMS ekakin enavaa',
      expected: 'Telegram එකට logging වෙද්දි,OTP එක SMS එකකින් එනවා',
      category: 'English abbreviations and short forms',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    // Convert a Date conversion in sentence
    {
      tcId: 'Pos_Fun_014',
      name: 'Convert a Date conversion in sentence',
      input: 'mama kaaryaalayata ekathu une December 16',
      expected: 'මම කාර්යාලයට එකතු උනෙ December 16',
      category: 'Dates',
      grammar: 'Simple sentence',
      length: 'M'
    },
    //Convert a Future Tense 
    {
      tcId: 'Pos_Fun_015',
      name: 'Convert a Future tense plan',
      input: 'mama labana maase rata yanavaa',
      expected: 'මම ලබන මාසෙ රට යනවා',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'M'
    },
    
    // Convert a past tense
    {
      tcId: 'Pos_Fun_016',
      name: 'Convert a past tense',
      input: 'mama giya maasee magee yaaluvaage gedhara giyaa',
      expected: 'මම ගිය මාසේ මගේ යාලුවාගෙ ගෙදර ගියා',
      category: 'Daily language usage',
      grammar: 'Past Tense',
      length: 'M'
    },

  //Convert a plural sentence
    {
      tcId: 'Pos_Fun_017',
      name: 'Convert a Plural sentence',
      input: 'api nidhaaganna yamu',
      expected: 'අපි නිදාගන්න යමු',
      category: 'Daily language usage',
      grammar: 'Plural Form',
      length: 'S'
    },
    
    // Convert a place namae preservation
    {
      tcId: 'Pos_Fun_018',
      name: 'Convert a place namae preservation',
      input: 'api ena maasee trip eka Jaffna valata yamu',
      expected: 'අපි එන මාසේ trip එක Jaffna වලට යමු',
      category: 'Names / places / common English words',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    // Convert currency and numbers into a sentence
    {
      tcId: 'Pos_Fun_019',
      name: 'Convert a currency and numbers into a sentence',
      input: 'mata Rs 290000 deposit karanna ooni campus ekee semester fees vidhihata',
      expected: 'මට Rs 290000 deposit කරන්න ඕනි campus එකේ semester fees විදිහට',
      category: 'Currency / numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Convert a Short sentence with unit of measurement
    {
      tcId: 'Pos_Fun_020',
      name: 'Convert a Short sentence with unit of measurement',
      input: 'mata bath 2kg dhennako.',
      expected:'මට බත් 2kg දෙන්නකො.',
      category: 'Units of measurements',
      grammar: 'Simple sentence',
      length: 'S'
    },
    //Convert a Lengthy response with sequential actions
    {
      tcId: 'Pos_Fun_021',
      name: 'convert a Lengthy response with sequential actions',
      input: 'hari dhaenata mama eeka balannam ,passe eeka hariyata karala dhennam',
      expected: 'හරි දැනට මම ඒක බලන්නම් ,පස්සෙ ඒක හරියට කරල දෙන්නම්',
      category: 'Greeting / request / response',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    // Convert a Postive sentence
    {
      tcId: 'Pos_Fun_022',
      name: 'Convert a Positive sentence ',
      input: 'eeka hariyata balalaa api mokak hari plaen karamu',
      expected: 'ඒක හරියට බලලා අපි මොකක් හරි ප්ලැන් කරමු',
      category: 'Daily language usage',
      grammar: 'Positive form',
      length: 'M'
    },
    
    // Convert a Positive request with negotiation 
    {
      tcId: 'Pos_Fun_023',
      name: 'Convert a Positive request with negotiation ',
      input: 'mata adha raee chocolate ekak kanna hithenavaa. oyaata puluvandha enakota mata eekak aran enna.',
      expected: 'මට අද රෑ chocolate එකක් කන්න හිතෙනවා. ඔයාට පුලුවන්ද එනකොට මට ඒකක් අරන් එන්න.',
      category: 'request',
      grammar: 'Request with negotiation',
      length: 'M'
    },
    
    // Convert a Long paragraph-style
    {
      tcId: 'Pos_Fun_024',
      name: 'Convert a Long paragraph-style',
      input: 'mama heta office gihin meeting ekata attend venavaa,iitapasse havasa gym ekata yanavaa workout karanna,workout eken passe aayee gedhara aevillaa wash eekak dhaagena dinner valata eliyata yanavaa,dinner aragena aavayin passe office eke reports vagayak hadhann oni submit karanna e okkoma heta dhavasea karaganna puluvan unoth mata weekend eka relax eeke gatha karanna puluvan naeththam mata weekend ekeath full work load ekak ekkalaa spend karanna thamayi venne last weekend eka vagema.',
      expected: 'මම හෙට office ගිහින් meeting එකට attend වෙනවා,ඊටපස්සෙ හවස gym එකට යනවා workout කරන්න,workout එකෙන් පස්සෙ ආයේ ගෙදර ඇවිල්ලා wash ඒකක් දාගෙන dinner වලට එලියට යනවා,dinner අරගෙන ආවයින් පස්සෙ office eke reports වගයක් හදන්න් ඔනි submit කරන්න එ ඔක්කොම හෙට දවසේ කරගන්න පුලුවන් උනොත් මට weekend එක relax ඒකෙ ගත කරන්න පුලුවන් නැත්තම් මට weekend එකේත් full work load එකක් එක්කලා spend කරන්න තමයි වෙන්නෙ last weekend එක වගෙම.',
      category: 'Daily language usage',
      grammar: 'Compound/Complex sentence ',
      length: 'L'
    }
  ],
  //Convert missing space between words
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Missing space between words',
      input: 'mamayanavaamonaaharikaalaaenna',
      expected: 'මම යනවා මොනා හරි කාලා එන්න',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    //Convert a Joined compound words
    {
      tcId: 'Neg_Fun_002',
      name: 'Joined compound words',
      input: 'mamavaedakaapipassekathaakaramudha',
      expected: 'මම වැඩක අපි පස්සෙ කතාකරමුද',
      category: 'Typographical error handling',
      grammar: 'Future tense',
      length: 'M'
    },
    //Convert a Mixed spacing issues
    {
      tcId: 'Neg_Fun_003',
      name: 'Mixed spacing issues',
      input: 'api   ikmanata  yamunaeththam parakku veyi',
      expected: 'අපි ඉක්මනට යමු නැත්තම් පරක්කු වෙයි',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'M'
    },

    {
      tcId: 'Neg_Fun_004',
      name: 'Line break in sentence',
      input: 'oyaa enavadha?maath ekkalaa yanna',
      expected: 'ඔයා එනවද?/nමාත් එක්කලා යන්න',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'M'
    },
    //Informal slang 
    {
      tcId: 'Neg_Fun_005',
      name: 'Informal slang phrase',
      input: 'ela machan ubanam supiriyak',
      expected: ' එල මචන් උඹනම් සුපිරියක්',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Colloquial expression-casual negative',
      input: 'Oya mokak hari karanna matanam therenne na',
      expected: 'ඔයා මොකාක් හරි කරන්න මටනම් තේරෙන්නෙ නැ',
      category: 'Slang / informal language',
      grammar: 'Negative/Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Mixed English with errors',
      input: 'mamaehenamTeamsekenaddwennam',
      expected: 'මම එහෙනම් Teams එකෙන් add වෙන්නම්',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'Abbreviation in sentence',
      input: 'mata ASAP eeka oonee naeththam mata maagea vaedea late venavaa',
      expected: 'මට ASAP ඒක ඕනෑ නැත්තම් මට මාගේ වැඩේ late වෙනවා',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Question with spacing error',
      input: 'oyaaadhaenavadha?',
      expected: 'ඔයා අද එනවද?',
      category: 'Typographical error handling',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Complex slang statement',
      input: 'eyi machan eka hariyata check karala dennako',
      expected: 'එයි මචන් එක හරියට check කරල දේන්නකො',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'M'
    }
  ],
  
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'mama sellam karanna yanavaa',
    partialInput: 'mama sellam',
    expectedFull: 'මම සෙල්ලම් කරන්න යනවා',
    category: 'Usability flow',
    grammar: 'Present tense',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(3000);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});