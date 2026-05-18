// Province -> District data
const districts = {
  'กรุงเทพมหานคร': ['พระนคร', 'ดุสิต', 'บางรัก', 'สาทร', 'ลาดกระบัง'],
  'เชียงใหม่': ['เมืองเชียงใหม่', 'จอมทอง', 'เชียงดาว', 'ดอยสะเก็ด', 'สันทราย'],
  'ภูเก็ต': ['เมืองภูเก็ต', 'กะทู้', 'ถลาง'],
  'ขอนแก่น': ['เมืองขอนแก่น', 'บ้านฝาง', 'พระยืน', 'หนองเรือ', 'ชุมแพ'],
  'ชลบุรี': ['เมืองชลบุรี', 'บ้านบึง', 'บางละมุง', 'พัทยา', 'พานทอง'],
}

const provinceSelect = document.getElementById('province')
const districtSelect = document.getElementById('district')

// TODO: When the user selects a province, populate the district <select>
// with the matching districts from the data object above
// If no province is selected (empty value), reset district to "-- Select Province first --"
