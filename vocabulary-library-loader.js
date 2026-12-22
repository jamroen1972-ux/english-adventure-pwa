(function(global){
  'use strict';
  const LIBRARY_URL='./data/vocabulary-library.json';
  const EXPECTED_COUNT=1200;
  const SCHEMA_VERSION=1;
  const ANIMAL_GROUPS=new Set(['mammals','birds','reptiles','fish','amphibians','insects','crustaceans','mollusks','invertebrates','arachnids']);
  const LABELS={
    animals:'🐾 สัตว์',numbers:'🔢 ตัวเลข',colors:'🎨 สี',
    body:'🖐️ ร่างกาย',clothing:'👕 เสื้อผ้า',accessories_personal_items:'🎒 ของใช้ส่วนตัว',
    food_drinks:'🍽️ อาหารและเครื่องดื่ม',fruits_vegetables:'🍎 ผักและผลไม้',
    household_furniture:'🪑 ของใช้ในบ้าน',appliances:'🔌 เครื่องใช้ไฟฟ้า',
    school_supplies:'✏️ อุปกรณ์การเรียน',transportation:'🚌 การเดินทาง',
    places_buildings:'🏫 สถานที่และอาคาร',people_occupations:'👨‍🍳 ผู้คนและอาชีพ',
    nature_weather:'🌦️ ธรรมชาติและอากาศ',sports_activities:'⚽ กีฬาและกิจกรรม',
    actions_routines:'🏃 การกระทำและกิจวัตร',community_health_safety:'🏥 ชุมชน สุขภาพและความปลอดภัย'
  };
  const TOP_LEVEL=new Set(Object.keys(LABELS));
  function groupFor(category){
    if(ANIMAL_GROUPS.has(category))return 'animals';
    const aliases={numbers_quantities:'numbers',colors_shapes:'colors',body_parts:'body',fruits_vegetables:'fruits'};
    return aliases[category]||category;
  }
  function validate(payload){
    if(!payload||payload.schemaVersion!==SCHEMA_VERSION||payload.libraryId!=='english-adventure-vocabulary-1200')throw new Error('รูปแบบคลังคำศัพท์ไม่ตรงรุ่น');
    if(payload.targetCount!==EXPECTED_COUNT||!Array.isArray(payload.items)||payload.items.length!==EXPECTED_COUNT)throw new Error('จำนวนคำศัพท์ไม่ครบ 1,200 รายการ');
    const ids=new Set(),english=new Set(),thai=new Set();
    for(const item of payload.items){
      if(!item||typeof item.id!=='string'||!item.id.trim()||typeof item.englishName!=='string'||!item.englishName.trim()||
        typeof item.thaiName!=='string'||!item.thaiName.trim()||typeof item.visualToken!=='string'||!item.visualToken.trim()||
        typeof item.category!=='string'||!item.category.trim())throw new Error('พบรายการคำศัพท์ที่ข้อมูลไม่ครบ');
      const id=item.id.trim(),en=item.englishName.trim().toLocaleLowerCase(),th=item.thaiName.trim().toLocaleLowerCase();
      if(ids.has(id)||english.has(en)||thai.has(th))throw new Error('พบรหัสหรือชื่อคำศัพท์ซ้ำ');
      ids.add(id);english.add(en);thai.add(th);
      if(!TOP_LEVEL.has(groupFor(item.category)))throw new Error('พบหมวดคำศัพท์ที่ไม่รองรับ: '+item.category);
    }
    return payload;
  }
  function toTuple(item){return [item.englishName.trim().toLocaleUpperCase(),item.thaiName.trim(),item.visualToken.trim()];}
  function buildCategories(payload){
    const grouped={};
    for(const item of payload.items){
      const key=groupFor(item.category);
      (grouped[key]||(grouped[key]=[])).push(toTuple(item));
    }
    const result={};
    for(const key of Object.keys(LABELS)){
      if(grouped[key]&&grouped[key].length)result[key]={n:LABELS[key],d:grouped[key]};
    }
    return result;
  }
  let cached=null;
  async function load(){
    if(cached)return cached;
    const response=await fetch(LIBRARY_URL,{cache:'no-store'});
    if(!response.ok)throw new Error('โหลดคลังคำศัพท์ไม่สำเร็จ ('+response.status+')');
    const payload=validate(await response.json());
    cached={categories:buildCategories(payload),count:payload.items.length};
    return cached;
  }
  global.VocabLibraryLoader={load,validate,buildCategories,toTuple};
})(window);
