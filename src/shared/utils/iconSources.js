/**
 * Raw SVG sources for the inline icon set.
 *
 * Every icon lives in `src/assets/icons/set/<name>.svg` and is imported as a
 * raw string. `inner()` strips the outer `<svg>` element so the component can
 * reuse the path markup while keeping `currentColor`, `size` and
 * `strokeWidth` under the component's control.
 */
import gridSvg from '../../assets/icons/set/grid.svg?raw';
import usersSvg from '../../assets/icons/set/users.svg?raw';
import shieldUserSvg from '../../assets/icons/set/shieldUser.svg?raw';
import idCardSvg from '../../assets/icons/set/idCard.svg?raw';
import capSvg from '../../assets/icons/set/cap.svg?raw';
import bookSvg from '../../assets/icons/set/book.svg?raw';
import listCheckSvg from '../../assets/icons/set/listCheck.svg?raw';
import clipCheckSvg from '../../assets/icons/set/clipCheck.svg?raw';
import awardSvg from '../../assets/icons/set/award.svg?raw';
import contentReviewSvg from '../../assets/icons/set/contentReview.svg?raw';
import mentorSvg from '../../assets/icons/set/mentor.svg?raw';
import rocketSvg from '../../assets/icons/set/rocket.svg?raw';
import briefcaseSvg from '../../assets/icons/set/briefcase.svg?raw';
import handHeartSvg from '../../assets/icons/set/handHeart.svg?raw';
import chartLineSvg from '../../assets/icons/set/chartLine.svg?raw';
import chatSvg from '../../assets/icons/set/chat.svg?raw';
import helpSvg from '../../assets/icons/set/help.svg?raw';
import mapPinSvg from '../../assets/icons/set/mapPin.svg?raw';
import activitySvg from '../../assets/icons/set/activity.svg?raw';
import settingsSvg from '../../assets/icons/set/settings.svg?raw';
import chevronRightSvg from '../../assets/icons/set/chevronRight.svg?raw';
import chevronLeftSvg from '../../assets/icons/set/chevronLeft.svg?raw';
import chevronDownSvg from '../../assets/icons/set/chevronDown.svg?raw';
import searchSvg from '../../assets/icons/set/search.svg?raw';
import bellSvg from '../../assets/icons/set/bell.svg?raw';
import userEditSvg from '../../assets/icons/set/userEdit.svg?raw';
import courseDocSvg from '../../assets/icons/set/courseDoc.svg?raw';
import folderPlusSvg from '../../assets/icons/set/folderPlus.svg?raw';
import partnerCardSvg from '../../assets/icons/set/partnerCard.svg?raw';
import opportunitySvg from '../../assets/icons/set/opportunity.svg?raw';
import usersGroupSvg from '../../assets/icons/set/usersGroup.svg?raw';
import mailSvg from '../../assets/icons/set/mail.svg?raw';
import kebabSvg from '../../assets/icons/set/kebab.svg?raw';
import editSquareSvg from '../../assets/icons/set/editSquare.svg?raw';
import copySvg from '../../assets/icons/set/copy.svg?raw';
import eyeSvg from '../../assets/icons/set/eye.svg?raw';
import historySvg from '../../assets/icons/set/history.svg?raw';
import shieldCheckSvg from '../../assets/icons/set/shieldCheck.svg?raw';
import shieldSvg from '../../assets/icons/set/shield.svg?raw';
import userMinusSvg from '../../assets/icons/set/userMinus.svg?raw';
import userDeactivateSvg from '../../assets/icons/set/userDeactivate.svg?raw';
import userCheckSvg from '../../assets/icons/set/userCheck.svg?raw';
import userCogSvg from '../../assets/icons/set/userCog.svg?raw';
import userSearchSvg from '../../assets/icons/set/userSearch.svg?raw';
import closeSvg from '../../assets/icons/set/close.svg?raw';
import filterSvg from '../../assets/icons/set/filter.svg?raw';
import downloadSvg from '../../assets/icons/set/download.svg?raw';
import exportBoxSvg from '../../assets/icons/set/exportBox.svg?raw';
import checkSvg from '../../assets/icons/set/check.svg?raw';
import arrowLeftSvg from '../../assets/icons/set/arrowLeft.svg?raw';
import arrowRightSvg from '../../assets/icons/set/arrowRight.svg?raw';
import globeSvg from '../../assets/icons/set/globe.svg?raw';
import linkSvg from '../../assets/icons/set/link.svg?raw';
import instagramIconSvg from '../../assets/icons/set/instagramIcon.svg?raw';
import videoSvg from '../../assets/icons/set/video.svg?raw';
import phoneSvg from '../../assets/icons/set/phone.svg?raw';
import buildingSvg from '../../assets/icons/set/building.svg?raw';
import plusSvg from '../../assets/icons/set/plus.svg?raw';
import logoutSvg from '../../assets/icons/set/logout.svg?raw';
import userSvg from '../../assets/icons/set/user.svg?raw';
import accountSvg from '../../assets/icons/set/account.svg?raw';
import building2Svg from '../../assets/icons/set/building2.svg?raw';
import brandGoogleSvg from '../../assets/icons/set/brand-google.svg?raw';
import brandFacebookSvg from '../../assets/icons/set/brand-facebook.svg?raw';
import brandAppleSvg from '../../assets/icons/set/brand-apple.svg?raw';
import brandLinkedinSvg from '../../assets/icons/set/brand-linkedin.svg?raw';
import brandXSvg from '../../assets/icons/set/brand-x.svg?raw';
import brandInstagramSvg from '../../assets/icons/set/brand-instagram.svg?raw';

const inner = (raw) =>
  raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

/** Outline icon markup keyed by icon name. */
export const ICON_SOURCES = {
  grid: inner(gridSvg),
  users: inner(usersSvg),
  shieldUser: inner(shieldUserSvg),
  idCard: inner(idCardSvg),
  cap: inner(capSvg),
  book: inner(bookSvg),
  listCheck: inner(listCheckSvg),
  clipCheck: inner(clipCheckSvg),
  award: inner(awardSvg),
  contentReview: inner(contentReviewSvg),
  mentor: inner(mentorSvg),
  rocket: inner(rocketSvg),
  briefcase: inner(briefcaseSvg),
  handHeart: inner(handHeartSvg),
  chartLine: inner(chartLineSvg),
  chat: inner(chatSvg),
  help: inner(helpSvg),
  mapPin: inner(mapPinSvg),
  activity: inner(activitySvg),
  settings: inner(settingsSvg),
  chevronRight: inner(chevronRightSvg),
  chevronLeft: inner(chevronLeftSvg),
  chevronDown: inner(chevronDownSvg),
  search: inner(searchSvg),
  bell: inner(bellSvg),
  userEdit: inner(userEditSvg),
  courseDoc: inner(courseDocSvg),
  folderPlus: inner(folderPlusSvg),
  partnerCard: inner(partnerCardSvg),
  opportunity: inner(opportunitySvg),
  usersGroup: inner(usersGroupSvg),
  mail: inner(mailSvg),
  kebab: inner(kebabSvg),
  editSquare: inner(editSquareSvg),
  copy: inner(copySvg),
  eye: inner(eyeSvg),
  history: inner(historySvg),
  shieldCheck: inner(shieldCheckSvg),
  shield: inner(shieldSvg),
  userMinus: inner(userMinusSvg),
  userDeactivate: inner(userDeactivateSvg),
  userCheck: inner(userCheckSvg),
  userCog: inner(userCogSvg),
  userSearch: inner(userSearchSvg),
  close: inner(closeSvg),
  filter: inner(filterSvg),
  download: inner(downloadSvg),
  exportBox: inner(exportBoxSvg),
  check: inner(checkSvg),
  arrowLeft: inner(arrowLeftSvg),
  arrowRight: inner(arrowRightSvg),
  globe: inner(globeSvg),
  link: inner(linkSvg),
  instagramIcon: inner(instagramIconSvg),
  video: inner(videoSvg),
  phone: inner(phoneSvg),
  building: inner(buildingSvg),
  plus: inner(plusSvg),
  logout: inner(logoutSvg),
  user: inner(userSvg),
  account: inner(accountSvg),
  building2: inner(building2Svg),
};

/** Multi-colour brand glyphs used by the profile social rows. */
export const BRAND_SOURCES = {
  google: inner(brandGoogleSvg),
  facebook: inner(brandFacebookSvg),
  apple: inner(brandAppleSvg),
  linkedin: inner(brandLinkedinSvg),
  x: inner(brandXSvg),
  instagram: inner(brandInstagramSvg),
};
